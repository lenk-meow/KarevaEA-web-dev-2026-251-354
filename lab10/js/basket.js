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
