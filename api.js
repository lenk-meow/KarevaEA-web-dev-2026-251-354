async function requestApi(path, method = 'GET', data) {
    const headers = {};
    if (path.startsWith('/orders')) {
        let client = localStorage.getItem('foodClient');
        if (!client) {
            client = crypto.randomUUID().replaceAll('-', '');
            localStorage.setItem('foodClient', client);
        }
        headers['X-Client-Id'] = client;
    }
    const options = { method, headers, signal: AbortSignal.timeout(12000) };
    if (data) {
        headers['Content-Type'] = 'application/json';
        options.body = JSON.stringify(data);
    }
    const response = await fetch('/api' + path, options);
    if (!response.ok) {
        const error = await response.json().catch(() => null);
        throw new Error(error?.error || error?.message || 'Ошибка сервера ' + response.status);
    }
    return response.json();
}

function manageOrders(method, id, data) {
    return requestApi(id == null ? '/orders' : '/orders/' + id, method, data);
}

function dishField(category) {
    return category === 'main' ? 'main_course_id' : category + '_id';
}

function customerData(element) {
    const data = Object.fromEntries(new FormData(element));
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

async function submitOrder() {
    const button = form.querySelector('[type=submit]');
    button.disabled = true;
    try {
        const data = customerData(form);
        data.subscribe = Number(form.elements.subscribe.checked);
        for (const dish of Object.values(selected)) data[dishField(dish.category)] = dish.id;
        await manageOrders('POST', null, data);
        for (const name in selected) delete selected[name];
        updateOrder();
        form.reset();
        notify('Заказ успешно оформлен.');
    } catch (error) {
        notify('Не удалось сохранить заказ. ' + error.message);
    } finally {
        button.disabled = false;
    }
}
