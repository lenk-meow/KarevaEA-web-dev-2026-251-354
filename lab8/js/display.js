function card(dish, remove = false) {
    const block = document.createElement('div');
    block.className = 'dish';
    block.dataset.dish = dish.keyword;
    block.innerHTML = '<img alt=""><p class="price"></p><p class="name"></p>' +
        '<p class="weight"></p><button type="button"></button>';
    const photo = block.querySelector('img');
    photo.alt = dish.name;
    photo.src = dish.image;
    block.querySelector('.price').textContent = dish.price + ' ₽';
    block.querySelector('.name').textContent = dish.name;
    block.querySelector('.weight').textContent = dish.count;
    block.querySelector('button').textContent = remove ? 'Удалить' : 'Добавить';
    block.onclick = () => {
        const item = dishes.find(d => d.keyword === block.dataset.dish);
        if (remove) delete selected[item.category];
        else selected[item.category] = item;
        updateOrder();
    };
    return block;
}

function renderDishes() {
    for (const dish of dishes) {
        const grid = document.getElementById(dish.category);
        if (grid) grid.append(card(dish));
    }
}
