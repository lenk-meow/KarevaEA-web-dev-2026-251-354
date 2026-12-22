const categories = {
    "soup": "Суп",
    "main": "Главное блюдо",
    "drink": "Напиток"
};

const dishes = [
    {
        "keyword": "gazpacho",
        "name": "Гаспачо",
        "category": "soup",
        "price": 195,
        "count": "350 г",
        "image": "images/gazpacho.jpg"
    },
    {
        "keyword": "mushroom_soup",
        "name": "Грибной суп-пюре",
        "category": "soup",
        "price": 185,
        "count": "330 г",
        "image": "images/mushroom_soup.jpg"
    },
    {
        "keyword": "norway_soup",
        "name": "Норвежский суп",
        "category": "soup",
        "price": 270,
        "count": "330 г",
        "image": "images/norway_soup.jpg"
    },
    {
        "keyword": "lasagna",
        "name": "Лазанья с мясом",
        "category": "main",
        "price": 385,
        "count": "310 г",
        "image": "images/lasagna.jpg"
    },
    {
        "keyword": "fishrice",
        "name": "Рыбная котлета с рисом",
        "category": "main",
        "price": 320,
        "count": "280 г",
        "image": "images/fishrice.jpg"
    },
    {
        "keyword": "potato",
        "name": "Картофель с грибами",
        "category": "main",
        "price": 260,
        "count": "250 г",
        "image": "images/potato.jpg"
    },
    {
        "keyword": "apple-juice",
        "name": "Яблочный сок",
        "category": "drink",
        "price": 90,
        "count": "300 мл",
        "image": "images/apple-juice.jpg"
    },
    {
        "keyword": "orange-juice",
        "name": "Апельсиновый сок",
        "category": "drink",
        "price": 120,
        "count": "300 мл",
        "image": "images/orange-juice.jpg"
    },
    {
        "keyword": "carrot-juice",
        "name": "Морковный сок",
        "category": "drink",
        "price": 110,
        "count": "300 мл",
        "image": "images/carrot-juice.jpg"
    }
];

dishes.sort((a, b) => a.name.localeCompare(b.name, "ru"));
