const historyBody = document.querySelector('#history');
const modal = document.querySelector('#modal');

function contents(row) {
    return dishes.filter(d => Number(row[dishField(d.category)]) === d.id);
}

function delivery(row) {
    return row.delivery_type === 'now' ? 'Как можно скорее (с 7:00 до 23:00)' : row.delivery_time?.slice(0, 5);
}

function formatDate(row) {
    return new Date(row.created_at).toLocaleString('ru-RU', { timeZone: 'Europe/Moscow' });
}

function refreshOrders() {
    try {
        const rows = readOrders();
        rows.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        historyBody.replaceChildren();
        document.querySelector('#none').hidden = rows.length > 0;
        rows.forEach((row, index) => {
            const tr = historyBody.insertRow();
            const items = contents(row);
            const names = items.map(d => d.name).join(', ');
            const total = items.reduce((sum, d) => sum + Number(d.price), 0);
            for (const value of [index + 1, formatDate(row), names, total + ' ₽', delivery(row)]) {
                tr.insertCell().textContent = value;
            }
            const actions = tr.insertCell();
            for (const title of ['Подробнее', 'Редактирование', 'Удаление']) {
                const button = document.createElement('button');
                button.textContent = title;
                button.onclick = () => openOrder(row, title, items, total);
                actions.append(button);
            }
        });
    } catch (error) {
        notify('Не удалось загрузить заказы. ' + error.message);
    }
}

function openOrder(row, title, items, total) {
    modal.innerHTML = '<button class="close" aria-label="Закрыть">×</button><h2></h2>' +
        '<form><div></div><p class="error"></p><button type="submit"></button> <button type="button">Отмена</button></form>';
    modal.querySelector('h2').textContent = title + ' №' + row.id;
    const editor = modal.querySelector('form');
    const box = editor.querySelector('div');
    const confirmButton = editor.querySelector('[type=submit]');
    const cancel = editor.querySelector('[type=button]');
    cancel.onclick = modal.querySelector('.close').onclick = () => modal.close();
    if (title === 'Подробнее') {
        const info = document.createElement('p');
        info.textContent = [formatDate(row), row.full_name, row.email, row.phone, row.delivery_address,
            'Доставка — ' + delivery(row), 'Комментарий — ' + (row.comment || 'нет'),
            'Рассылка — ' + (Number(row.subscribe) ? 'да' : 'нет'), '',
            ...items.map(d => d.name + ' · ' + d.price + ' ₽'), 'Итого ' + total + ' ₽'].join('\n');
        box.append(info);
        confirmButton.textContent = 'Ок';
        cancel.hidden = true;
    } else if (title === 'Удаление') {
        box.textContent = 'Удалить этот заказ?';
        confirmButton.textContent = 'Да';
    } else {
        box.append(document.querySelector('template').content.cloneNode(true));
        for (const name of ['full_name', 'email', 'phone', 'delivery_address', 'delivery_type', 'comment']) {
            editor.elements[name].value = row[name] || '';
        }
        editor.elements.delivery_time.value = row.delivery_time?.slice(0, 5) || '';
        editor.onchange = () => {
            const timed = editor.elements.delivery_type.value === 'by_time';
            editor.elements.delivery_time.required = timed;
            editor.elements.delivery_time.disabled = !timed;
        };
        editor.onchange();
        confirmButton.textContent = 'Сохранить';
    }
    editor.onsubmit = event => {
        event.preventDefault();
        if (title === 'Подробнее') return modal.close();
        confirmButton.disabled = true;
        try {
            const remove = title === 'Удаление';
            const rows = readOrders();
            const index = rows.findIndex(item => item.id === row.id);
            if (index < 0) throw new Error('Заказ больше не существует.');
            if (remove) rows.splice(index, 1);
            else {
                const changes = customerData(editor);
                Object.assign(rows[index], changes);
                if (changes.delivery_type === 'now') delete rows[index].delivery_time;
            }
            saveOrders(rows);
            modal.close();
            notify(remove ? 'Заказ удалён' : 'Заказ успешно изменён');
            refreshOrders();
        } catch (error) {
            editor.querySelector('.error').textContent = error.message;
        } finally {
            confirmButton.disabled = false;
        }
    };
    modal.showModal();
}

loadDishes().then(ready => {
    if (ready) refreshOrders();
});
