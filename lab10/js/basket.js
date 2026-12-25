function basketKey() {
    return 'basketLab10';
}

function saveBasket(items) {
    if (items.length) localStorage.setItem(basketKey(), JSON.stringify(items.map(d => d.id)));
    else localStorage.removeItem(basketKey());
}

function restoreBasket() {
    const ids = JSON.parse(localStorage.getItem(basketKey()) || '[]');
    for (const dish of dishes) {
        if (ids.includes(dish.id)) selected[dish.category] = dish;
    }
}

function showBasket(items) {
    basket.replaceChildren();
    for (const dish of items) basket.append(card(dish, true));
    document.querySelector('#empty').hidden = items.length > 0;
}

const ordersKey = 'ordersLab10';

function readOrders() {
    return JSON.parse(localStorage.getItem(ordersKey) || '[]');
}

function saveOrders(rows) {
    localStorage.setItem(ordersKey, JSON.stringify(rows));
}

function dishField(category) {
    return category === 'main' ? 'main_course_id' : category + '_id';
}

function customerData(element) {
    const data = Object.fromEntries(new FormData(element));
    for (const key of ['full_name', 'phone', 'delivery_address']) {
        if (!data[key].trim()) throw new Error('Заполните данные получателя.');
    }
    if (data.delivery_type === 'now') delete data.delivery_time;
    else {
        const now = new Date().toLocaleTimeString('en-GB', {
            timeZone: 'Europe/Moscow', hour: '2-digit', minute: '2-digit'
        });
        if (!data.delivery_time || data.delivery_time <= now) {
            throw new Error('Выберите более позднее время доставки по Москве.');
        }
    }
    return data;
}

function submitOrder() {
    const button = form.querySelector('[type=submit]');
    button.disabled = true;
    try {
        const data = customerData(form);
        data.subscribe = Number(form.elements.subscribe.checked);
        for (const dish of Object.values(selected)) data[dishField(dish.category)] = dish.id;
        const rows = readOrders();
        rows.push({ ...data, id: Date.now(), created_at: new Date().toISOString() });
        saveOrders(rows);
        for (const name in selected) delete selected[name];
        updateOrder();
        form.reset();
        notify('Заказ сохранён в этом браузере.');
    } catch (error) {
        notify('Не удалось сохранить заказ. ' + error.message);
    } finally {
        button.disabled = false;
    }
}
