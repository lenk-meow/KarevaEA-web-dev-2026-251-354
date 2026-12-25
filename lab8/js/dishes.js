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
