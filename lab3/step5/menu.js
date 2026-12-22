const categories = {
    "soup": "Суп",
    "main": "Главное блюдо",
    "salad": "Салат или стартер",
    "drink": "Напиток",
    "dessert": "Десерт"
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
        "id": 4,
        "keyword": "ramen",
        "name": "Рамен со свининой",
        "category": "soup",
        "kind": "meat",
        "price": 375,
        "count": "425 г",
        "image": "../img/ramen.jpg"
    },
    {
        "id": 5,
        "keyword": "chicken",
        "name": "Куриный суп с лапшой",
        "category": "soup",
        "kind": "meat",
        "price": 330,
        "count": "350 г",
        "image": "../img/chicken.jpg"
    },
    {
        "id": 6,
        "keyword": "tomyum",
        "name": "Том-ям с креветками",
        "category": "soup",
        "kind": "fish",
        "price": 480,
        "count": "500 г",
        "image": "../img/tomyum.jpg"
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
        "id": 10,
        "keyword": "cutlet",
        "name": "Котлеты с пюре",
        "category": "main",
        "kind": "meat",
        "price": 310,
        "count": "280 г",
        "image": "../img/cutlet.jpg"
    },
    {
        "id": 11,
        "keyword": "shrimppasta",
        "name": "Паста с креветками",
        "category": "main",
        "kind": "fish",
        "price": 420,
        "count": "300 г",
        "image": "../img/shrimppasta.jpg"
    },
    {
        "id": 12,
        "keyword": "pizza",
        "name": "Пицца Маргарита",
        "category": "main",
        "kind": "veg",
        "price": 390,
        "count": "350 г",
        "image": "../img/pizza.jpg"
    },
    {
        "id": 13,
        "keyword": "caesar",
        "name": "Цезарь с курицей",
        "category": "salad",
        "kind": "meat",
        "price": 340,
        "count": "220 г",
        "image": "../img/caesar.jpg"
    },
    {
        "id": 14,
        "keyword": "caprese",
        "name": "Капрезе",
        "category": "salad",
        "kind": "veg",
        "price": 290,
        "count": "180 г",
        "image": "../img/caprese.jpg"
    },
    {
        "id": 15,
        "keyword": "tunasalad",
        "name": "Салат с тунцом",
        "category": "salad",
        "kind": "fish",
        "price": 430,
        "count": "230 г",
        "image": "../img/tunasalad.jpg"
    },
    {
        "id": 16,
        "keyword": "saladwithegg",
        "name": "Овощной салат с яйцом",
        "category": "salad",
        "kind": "veg",
        "price": 250,
        "count": "200 г",
        "image": "../img/saladwithegg.jpg"
    },
    {
        "id": 17,
        "keyword": "frenchfries1",
        "name": "Картофель фри с сырным соусом",
        "category": "salad",
        "kind": "veg",
        "price": 170,
        "count": "150 г",
        "image": "../img/frenchfries1.jpg"
    },
    {
        "id": 18,
        "keyword": "frenchfries2",
        "name": "Картофель фри с кетчупом",
        "category": "salad",
        "kind": "veg",
        "price": 165,
        "count": "150 г",
        "image": "../img/frenchfries2.jpg"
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
    },
    {
        "id": 22,
        "keyword": "tea",
        "name": "Чёрный чай",
        "category": "drink",
        "kind": "hot",
        "price": 80,
        "count": "300 мл",
        "image": "../img/tea.jpg"
    },
    {
        "id": 23,
        "keyword": "greentea",
        "name": "Зелёный чай",
        "category": "drink",
        "kind": "hot",
        "price": 85,
        "count": "300 мл",
        "image": "../img/greentea.jpg"
    },
    {
        "id": 24,
        "keyword": "cappuccino",
        "name": "Капучино",
        "category": "drink",
        "kind": "hot",
        "price": 165,
        "count": "250 мл",
        "image": "../img/cappuccino.jpg"
    },
    {
        "id": 25,
        "keyword": "baklava",
        "name": "Пахлава",
        "category": "dessert",
        "kind": "small",
        "price": 195,
        "count": "100 г",
        "image": "../img/baklava.jpg"
    },
    {
        "id": 26,
        "keyword": "checheesecake",
        "name": "Чизкейк",
        "category": "dessert",
        "kind": "small",
        "price": 230,
        "count": "110 г",
        "image": "../img/checheesecake.jpg"
    },
    {
        "id": 27,
        "keyword": "chocolatecheesecake",
        "name": "Шоколадный чизкейк",
        "category": "dessert",
        "kind": "small",
        "price": 245,
        "count": "110 г",
        "image": "../img/chocolatecheesecake.jpg"
    },
    {
        "id": 28,
        "keyword": "chocolatecake",
        "name": "Шоколадный торт",
        "category": "dessert",
        "kind": "medium",
        "price": 280,
        "count": "180 г",
        "image": "../img/chocolatecake.jpg"
    },
    {
        "id": 29,
        "keyword": "donuts2",
        "name": "Три пончика",
        "category": "dessert",
        "kind": "medium",
        "price": 310,
        "count": "210 г",
        "image": "../img/donuts2.jpg"
    },
    {
        "id": 30,
        "keyword": "donuts",
        "name": "Шесть пончиков",
        "category": "dessert",
        "kind": "large",
        "price": 550,
        "count": "420 г",
        "image": "../img/donuts.jpg"
    }
];
const dishes = localMenu.sort((a, b) => a.name.localeCompare(b.name, 'ru'));
