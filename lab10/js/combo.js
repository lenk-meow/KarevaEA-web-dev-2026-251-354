// Десерт не влияет на допустимость комбо.
function missing({ soup, main, salad, drink, dessert }) {
    if (!soup && !main && !salad && !drink && !dessert) return 'Ничего не выбрано. Выберите блюда для заказа';
    if (!main && !salad && soup) return 'Выберите главное блюдо/салат/стартер';
    if (!main && !soup && salad) return 'Выберите суп или главное блюдо';
    if (!main && !soup) return 'Выберите главное блюдо';
    if (!drink) return 'Выберите напиток';
    return '';
}

function notify(message, showHistory = false) {
    const dialog = document.createElement('dialog');
    dialog.innerHTML = '<p></p><button>Окей</button>';
    dialog.querySelector('p').textContent = message;
    if (showHistory) {
        const link = document.createElement('a');
        link.href = 'orders.html';
        link.textContent = 'Посмотреть заказы';
        dialog.querySelector('p').append(' ', link);
    }
    dialog.querySelector('button').onclick = () => dialog.close();
    dialog.onclose = () => dialog.remove();
    document.body.append(dialog);
    dialog.showModal();
}
