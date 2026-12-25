const categories = {
    "soup": "Суп",
    "main": "Главное блюдо",
    "salad": "Салат или стартер",
    "drink": "Напиток",
    "dessert": "Десерт"
};

let dishes = [];

async function fetchMenu(url) {
    const response = await fetch(url, { signal: AbortSignal.timeout(5000) });
    if (!response.ok) throw new Error('Ошибка загрузки: ' + response.status);
    const menu = await response.json();
    if (!Array.isArray(menu) || !menu.length) throw new Error('Меню недоступно.');
    return menu;
}

async function loadDishes() {
    try {
        dishes = await fetchMenu('/api/dishes').catch(() => fetchMenu('./api.json'));
        dishes.sort((a, b) => a.name.localeCompare(b.name, 'ru'));
        return true;
    } catch (error) {
        notify('Не удалось загрузить меню. ' + error.message);
        return false;
    }
}
