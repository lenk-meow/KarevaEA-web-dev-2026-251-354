"""Локальный сервер сайта и REST API лабораторной 10."""
import json
import re
import sqlite3
from contextlib import closing
from datetime import datetime, timezone, timedelta
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent
DB = Path.home() / '.obedennaya' / (ROOT.name + '.sqlite3')
MENU = json.loads((ROOT / 'dishes.json').read_text(encoding='utf-8'))
DISH_FIELDS = {
    d['id']: 'main_course_id' if d['category'] == 'main' else d['category'] + '_id'
    for d in MENU
}
FIELDS = set(DISH_FIELDS.values())
MOSCOW = timezone(timedelta(hours=3))


def validate(data, creating):
    allowed = {'full_name', 'email', 'phone', 'delivery_address',
               'delivery_type', 'delivery_time', 'comment', 'subscribe'}
    if creating:
        allowed.update(FIELDS)
    if not isinstance(data, dict) or data.keys() - allowed:
        raise ValueError('Недопустимые поля заказа.')
    for key, value in data.items():
        if key in FIELDS:
            if type(value) is not int or DISH_FIELDS.get(value) != key:
                raise ValueError('Неверный код блюда.')
        elif key == 'subscribe':
            if value not in (0, 1):
                raise ValueError('Неверное значение подписки.')
        elif not isinstance(value, str) or len(value) > 2000:
            raise ValueError('Проверьте текстовые поля.')
    for key in ('full_name', 'email', 'phone', 'delivery_address'):
        if not data.get(key, '').strip():
            raise ValueError('Заполните данные получателя.')
    if not re.fullmatch(r'[^@\s]+@[^@\s]+', data['email']):
        raise ValueError('Проверьте электронную почту.')
    if data.get('delivery_type') == 'now':
        data.pop('delivery_time', None)
    elif data.get('delivery_type') == 'by_time':
        t = data.get('delivery_time', '')
        if not (re.fullmatch(r'\d\d:[0-5][05]', t) and '07:00' <= t <= '23:00'
                and t > datetime.now(MOSCOW).strftime('%H:%M')):
            raise ValueError('Укажите будущее время доставки с 07 до 23 по Москве.')
    else:
        raise ValueError('Выберите способ доставки.')
    if creating and ('drink_id' not in data or not (
            'main_course_id' in data or {'soup_id', 'salad_id'} <= data.keys())):
        raise ValueError('Проверьте состав ланча.')


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args):
        super().__init__(*args, directory=str(ROOT))

    def reply(self, status, result):
        body = json.dumps(result, ensure_ascii=False).encode()
        self.send_response(status)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Cache-Control', 'no-store')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def send_head(self):
        path = Path(self.translate_path(self.path)).resolve()
        if path.is_dir():
            path /= 'index.html'
        if not path.is_relative_to(ROOT) or not path.is_file() or path.suffix.lower() not in {
                '.html', '.css', '.js', '.jpg', '.jpeg', '.png', '.svg', '.webp', '.ico', '.woff2'}:
            self.send_error(404)
            return
        return super().send_head()

    def do_GET(self):
        path = urlsplit(self.path).path
        if not path.startswith('/api/'):
            return super().do_GET()
        if path == '/api/dishes':
            return self.reply(200, MENU)
        self.orders()

    def orders(self):
        match = re.fullmatch(r'/api/orders(?:/([1-9][0-9]{0,17}))?', urlsplit(self.path).path)
        if not match:
            return self.reply(404, {'error': 'Адрес не найден.'})
        owner = self.headers.get('X-Client-Id', '')
        if not re.fullmatch('[a-f0-9]{32}', owner):
            return self.reply(401, {'error': 'Нет идентификатора браузера.'})
        order_id = match[1]
        method = self.command
        try:
            if method in ('POST', 'PUT'):
                size = int(self.headers.get('Content-Length', 0))
                if not 0 < size <= 65536:
                    return self.reply(400, {'error': 'Проверьте размер запроса.'})
                data = json.loads(self.rfile.read(size))
                validate(data, method == 'POST')
            with closing(sqlite3.connect(DB)) as db, db:
                if method == 'POST' and not order_id:
                    data['created_at'] = datetime.now(timezone.utc).isoformat()
                    cursor = db.execute('INSERT INTO orders(owner, body) VALUES (?, ?)',
                                        (owner, json.dumps(data)))
                    result = dict(data, id=cursor.lastrowid)
                elif method == 'GET' and not order_id:
                    result = [dict(json.loads(body), id=i) for i, body in db.execute(
                        'SELECT id, body FROM orders WHERE owner=? ORDER BY id DESC', (owner,))]
                elif order_id and method in ('GET', 'PUT', 'DELETE'):
                    db.execute('BEGIN IMMEDIATE')
                    row = db.execute('SELECT body FROM orders WHERE owner=? AND id=?',
                                     (owner, order_id)).fetchone()
                    if not row:
                        return self.reply(404, {'error': 'Заказ не найден.'})
                    result = json.loads(row[0])
                    if method == 'DELETE':
                        db.execute('DELETE FROM orders WHERE id=?', (order_id,))
                        result = {}
                    elif method == 'PUT':
                        result.pop('delivery_time', None)
                        result.update(data)
                        db.execute('UPDATE orders SET body=? WHERE id=?',
                                   (json.dumps(result), order_id))
                    result['id'] = int(order_id)
                else:
                    return self.reply(405, {'error': 'Метод недоступен.'})
            self.reply(201 if method == 'POST' else 200, result)
        except (json.JSONDecodeError, UnicodeError):
            self.reply(400, {'error': 'Неверный JSON.'})
        except ValueError as error:
            self.reply(400, {'error': str(error)})
        except sqlite3.Error:
            self.reply(500, {'error': 'Ошибка базы данных.'})

    do_POST = do_PUT = do_DELETE = orders


if __name__ == '__main__':
    DB.parent.mkdir(exist_ok=True)
    with closing(sqlite3.connect(DB)) as db, db:
        db.execute('CREATE TABLE IF NOT EXISTS orders (id INTEGER PRIMARY KEY AUTOINCREMENT, '
                   'owner TEXT NOT NULL, body TEXT NOT NULL)')
    with ThreadingHTTPServer(('127.0.0.1', 8010), Handler) as server:
        print('http://127.0.0.1:8010')
        server.serve_forever()
