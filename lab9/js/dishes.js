const categories = {
    "soup": "Суп",
    "main": "Главное блюдо",
    "salad": "Салат или стартер",
    "drink": "Напиток",
    "dessert": "Десерт"
};

let dishes = [];

async function loadDishes() {
    try {
        const menu = await requestApi('/dishes');
        if (!Array.isArray(menu) || !menu.length) throw new Error('Меню недоступно.');
        dishes = menu;
        dishes.sort((a, b) => a.name.localeCompare(b.name, 'ru'));
        return true;
    } catch (error) {
        notify('Не удалось загрузить меню. ' + error.message);
        return false;
    }
}
