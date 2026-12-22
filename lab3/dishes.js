let dishes = [];

async function loadDishes() {
    try {
        const response = await fetch('dishes.json');
        if (!response.ok) throw new Error('Меню недоступно');
        dishes = await response.json();
    } catch {
        // При открытии HTML с диска браузер может запретить чтение JSON.
        dishes = [...localMenu];
    }
    dishes.sort((a, b) => a.name.localeCompare(b.name, 'ru'));
    return true;
}
