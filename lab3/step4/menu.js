const categories = {
    "soup": "Суп",
    "main": "Главное блюдо",
    "drink": "Напиток"
};
const localMenu = [
    {
        "id": 1,
        "keyword": "gazpacho",
        "name": "Гаспачо",
        "category": "soup",
        "kind": "veg",
        "price": 195,
        "count": "350 г",
        "image": "../img/gazpacho.jpg"
    },
    {
        "id": 2,
        "keyword": "mushroom_soup",
        "name": "Грибной суп-пюре",
        "category": "soup",
        "kind": "veg",
        "price": 185,
        "count": "330 г",
        "image": "../img/mushroom_soup.jpg"
    },
    {
        "id": 3,
        "keyword": "norway_soup",
        "name": "Норвежский суп",
        "category": "soup",
        "kind": "fish",
        "price": 270,
        "count": "330 г",
        "image": "../img/norway_soup.jpg"
    },
    {
        "id": 7,
        "keyword": "lasagna",
        "name": "Лазанья с мясом",
        "category": "main",
        "kind": "meat",
        "price": 385,
        "count": "310 г",
        "image": "../img/lasagna.jpg"
    },
    {
        "id": 8,
        "keyword": "fishrice",
        "name": "Рыбная котлета с рисом",
        "category": "main",
        "kind": "fish",
        "price": 320,
        "count": "280 г",
        "image": "../img/fishrice.jpg"
    },
    {
        "id": 9,
        "keyword": "potato",
        "name": "Картофель с грибами",
        "category": "main",
        "kind": "veg",
        "price": 260,
        "count": "250 г",
        "image": "../img/potato.jpg"
    },
    {
        "id": 19,
        "keyword": "apple-juice",
        "name": "Яблочный сок",
        "category": "drink",
        "kind": "cold",
        "price": 90,
        "count": "300 мл",
        "image": "../img/apple-juice.jpg"
    },
    {
        "id": 20,
        "keyword": "orange-juice",
        "name": "Апельсиновый сок",
        "category": "drink",
        "kind": "cold",
        "price": 120,
        "count": "300 мл",
        "image": "../img/orange-juice.jpg"
    },
    {
        "id": 21,
        "keyword": "carrot-juice",
        "name": "Морковный сок",
        "category": "drink",
        "kind": "cold",
        "price": 110,
        "count": "300 мл",
        "image": "../img/carrot-juice.jpg"
    }
];
const dishes = localMenu.sort((a, b) => a.name.localeCompare(b.name, 'ru'));
