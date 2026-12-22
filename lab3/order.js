const selected = {};
const summary = document.querySelector('#summary');
const bar = document.querySelector('.bar');
const form = document.querySelector('#checkout');
const basket = document.querySelector('#basket');

function updateOrder() {
    const items = Object.values(selected);
    const total = items.reduce((sum, item) => sum + Number(item.price), 0);
    for (const block of document.querySelectorAll('.dish')) {
        block.classList.toggle('selected', items.some(d => d.keyword === block.dataset.dish));
    }
    if (summary) {
        summary.replaceChildren();
        if (!items.length && !basket) summary.textContent = 'Ничего не выбрано';
        else {
            for (const [category, title] of Object.entries(categories)) {
                const dish = selected[category];
                const line = document.createElement('p');
                const label = document.createElement('strong');
                label.textContent = title;
                let empty = category === 'drink' ? 'Напиток не выбран' : 'Блюдо не выбрано';
                if (basket) empty = category === 'main' ? 'Не выбрано' : 'Не выбран';
                line.append(label, document.createElement('br'), dish ? dish.name + ' · ' + dish.price + ' ₽' : empty);
                if (dish && !basket) {
                    const field = document.createElement('input');
                    field.type = 'hidden';
                    field.name = category;
                    field.value = dish.keyword;
                    line.append(field);
                }
                summary.append(line);
            }
            const cost = document.createElement('strong');
            cost.textContent = 'Стоимость заказа ' + total + ' ₽';
            summary.append(cost);
        }
    }
    if (bar || basket) {
        saveBasket(items);
        if (basket) showBasket(items);
        else {
            bar.hidden = !items.length;
            bar.querySelector('strong').textContent = 'Итого ' + total + ' ₽';
            const link = bar.querySelector('a');
            if (missing(selected)) link.removeAttribute('href');
            else link.href = 'order.html';
            bar.querySelector('span').textContent = missing(selected);
        }
    }
}

if (form) {
    form.onreset = () => {
        if (!basket) {
            for (const category in selected) delete selected[category];
            updateOrder();
        }
        form.elements.delivery_time.required = false;
    };
    form.onchange = () => {
        form.elements.delivery_time.required = form.elements.delivery_type.value === 'by_time';
    };
    // Сначала проверяем состав ланча, затем обязательные поля.
    form.noValidate = true;
    form.onsubmit = event => {
        if (typeof missing === 'function' && missing(selected)) {
            event.preventDefault();
            notify(missing(selected));
        } else if (!form.reportValidity()) {
            event.preventDefault();
        } else if (basket) {
            event.preventDefault();
            submitOrder();
        }
    };
}

async function start() {
    if (typeof loadDishes === 'function' && !await loadDishes()) return;
    if (bar || basket) restoreBasket();
    if (!basket) renderDishes();
    updateOrder();
}
start();
