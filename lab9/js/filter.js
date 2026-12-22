// Фильтр изменяет видимость карточек, выбранный заказ остаётся прежним.
for (const group of document.querySelectorAll('.filters')) {
    group.onclick = event => {
        const button = event.target.closest('button');
        if (!button) return;
        const previous = group.querySelector('.active');
        previous?.classList.remove('active');
        if (button !== previous) button.classList.add('active');
        const kind = group.querySelector('.active')?.dataset.kind;
        for (const block of group.nextElementSibling.children) {
            const item = dishes.find(d => d.keyword === block.dataset.dish);
            block.hidden = Boolean(kind && item.kind !== kind);
        }
    };
}
