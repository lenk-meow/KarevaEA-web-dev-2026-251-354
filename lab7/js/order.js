const selected = {};
const summary = document.querySelector('#summary');
const form = document.querySelector('#checkout');

function updateOrder() {
    const items = Object.values(selected);
    const total = items.reduce((sum, item) => sum + Number(item.price), 0);
    for (const block of document.querySelectorAll('.dish')) {
        block.classList.toggle('selected', items.some(d => d.keyword === block.dataset.dish));
    }
    if (summary) {
        summary.replaceChildren();
        if (!items.length) summary.textContent = 'Ничего не выбрано';
        else {
            for (const [category, title] of Object.entries(categories)) {
                const dish = selected[category];
                const line = document.createElement('p');
                const label = document.createElement('strong');
                label.textContent = title;
                let empty = category === 'drink' ? 'Напиток не выбран' : 'Блюдо не выбрано';

                line.append(label, document.createElement('br'), dish ? dish.name + ' · ' + dish.price + ' ₽' : empty);
                summary.append(line);
            }
            const cost = document.createElement('strong');
            cost.textContent = 'Стоимость заказа ' + total + ' ₽';
            summary.append(cost);
        }
    }

}

if (form) {
    form.onreset = () => {
        for (const category in selected) delete selected[category];
        updateOrder();
        form.elements.delivery_time.required = false;
    };
    form.onchange = () => {
        form.elements.delivery_time.required = form.elements.delivery_type.value === 'by_time';
    };
    // Сначала проверяем состав ланча, затем обязательные поля.
    form.noValidate = true;
    form.onsubmit = event => {
        if (missing(selected)) {
            event.preventDefault();
            notify(missing(selected));
        } else if (form.reportValidity()) {
            event.preventDefault();
            submitOrder();
        } else {
            event.preventDefault();
        }
    };
}

async function start() {
    if (!await loadDishes()) return;
    renderDishes();
    updateOrder();
}
start();

const ordersKey = 'ordersLab7';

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
