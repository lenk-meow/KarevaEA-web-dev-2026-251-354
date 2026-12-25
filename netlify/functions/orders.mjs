import { getStore } from '@netlify/blobs';
import { createHash, randomInt } from 'node:crypto';
import menu from '../../lab7/api.json' with { type: 'json' };

export const config = { path: ['/api/dishes', '/api/orders', '/api/orders/:id'] };

function reply(data, status = 200) {
    return Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
}

function fail(error, status = 400) {
    return reply({ error }, status);
}

function customer(body) {
    const data = {};
    for (const key of ['full_name', 'email', 'phone', 'delivery_address', 'comment']) {
        const value = body[key] ?? '';
        if (typeof value !== 'string' || value.length > 2000) return null;
        data[key] = value.trim();
        if (key !== 'comment' && !data[key]) return null;
    }
    if (!/^[^@\s]+@[^@\s]+$/.test(data.email)) return null;
    data.delivery_type = body.delivery_type;
    data.delivery_time = null;
    if (body.delivery_type === 'by_time') {
        const time = body.delivery_time;
        const now = new Date().toLocaleTimeString('en-GB', {
            timeZone: 'Europe/Moscow', hour: '2-digit', minute: '2-digit'
        });
        if (typeof time !== 'string' || !/^\d\d:[0-5][05]$/.test(time) ||
            time < '07:00' || time > '23:00' || time <= now) return null;
        data.delivery_time = time;
    } else if (body.delivery_type !== 'now') return null;
    return data;
}

function composition(body) {
    const items = {};
    for (const category of ['soup', 'main', 'salad', 'drink', 'dessert']) {
        const key = category === 'main' ? 'main_course_id' : category + '_id';
        if (body[key] == null) continue;
        if (!menu.some(d => d.category === category && d.id === body[key])) return null;
        items[key] = body[key];
    }
    if (!items.drink_id || !(items.main_course_id || (items.soup_id && items.salad_id))) return null;
    return items;
}

export default async function handler(req) {
    const path = new URL(req.url).pathname;
    const method = req.method;
    if (path === '/api/dishes') return method === 'GET' ? reply(menu) : fail('Только GET', 405);
    const token = req.headers.get('authorization')?.match(/^Bearer ([a-f0-9]{32})$/)?.[1];
    if (!token) return fail('Отсутствует идентификатор пользователя.', 401);
    const match = path.match(/^\/api\/orders(?:\/(\d{10}))?$/);
    if (!match) return fail('Адрес не найден.', 404);
    const id = match[1];
    if (!(id ? ['GET', 'PUT', 'DELETE'] : ['GET', 'POST']).includes(method)) {
        return fail('Метод недоступен.', 405);
    }
    const prefix = createHash('sha256').update(token).digest('hex') + '/';
    try {
        const store = getStore({ name: 'orders', consistency: 'strong' });
        if (!id && method === 'GET') {
            const { blobs } = await store.list({ prefix });
            const rows = await Promise.all(blobs.map(b => store.get(b.key, { type: 'json' })));
            return reply(rows.filter(Boolean));
        }
        const key = prefix + id;
        const row = id ? await store.get(key, { type: 'json' }) : null;
        if (id && !row) return fail('Заказ не найден.', 404);
        if (method === 'GET') return reply(row);
        if (method === 'DELETE') {
            await store.delete(key);
            return reply({ id: row.id });
        }
        const body = await req.json().catch(() => null);
        const data = body && customer(body);
        if (!data) return fail('Проверьте данные получателя и время доставки.');
        if (method === 'PUT') {
            const updated = { ...row, ...data };
            await store.setJSON(key, updated);
            return reply(updated);
        }
        const items = composition(body);
        if (!items) return fail('Проверьте состав ланча.');
        const order = { ...data, ...items, subscribe: Number(body.subscribe === 1),
            id: randomInt(1000000000, 10000000000), created_at: new Date().toISOString() };
        const result = await store.setJSON(prefix + order.id, order, { onlyIfNew: true });
        if (!result.modified) return fail('Повторите оформление заказа.', 409);
        return reply(order, 201);
    } catch {
        return fail('Хранилище заказов временно недоступно.', 503);
    }
}
