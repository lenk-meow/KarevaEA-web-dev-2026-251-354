const categories = {
    "soup": "Суп",
    "main": "Главное блюдо",
    "salad": "Салат или стартер",
    "drink": "Напиток",
    "dessert": "Десерт"
};

const dishes = [
    {
        "keyword": "gazpacho",
        "name": "Гаспачо",
        "category": "soup",
        "kind": "veg",
        "price": 195,
        "count": "350 г",
        "image": "images/gazpacho.jpg"
    },
    {
        "keyword": "mushroom_soup",
        "name": "Грибной суп-пюре",
        "category": "soup",
        "kind": "veg",
        "price": 185,
        "count": "330 г",
        "image": "images/mushroom_soup.jpg"
    },
    {
        "keyword": "norway_soup",
        "name": "Норвежский суп",
        "category": "soup",
        "kind": "fish",
        "price": 270,
        "count": "330 г",
        "image": "images/norway_soup.jpg"
    },
    {
        "keyword": "ramen",
        "name": "Рамен со свининой",
        "category": "soup",
        "kind": "meat",
        "price": 375,
        "count": "425 г",
        "image": "images/ramen.jpg"
    },
    {
        "keyword": "chicken",
        "name": "Куриный суп с лапшой",
        "category": "soup",
        "kind": "meat",
        "price": 330,
        "count": "350 г",
        "image": "images/chicken.jpg"
    },
    {
        "keyword": "tomyum",
        "name": "Том-ям с креветками",
        "category": "soup",
        "kind": "fish",
        "price": 480,
        "count": "500 г",
        "image": "images/tomyum.jpg"
    },
    {
        "keyword": "lasagna",
        "name": "Лазанья с мясом",
        "category": "main",
        "kind": "meat",
        "price": 385,
        "count": "310 г",
        "image": "images/lasagna.jpg"
    },
    {
        "keyword": "fishrice",
        "name": "Рыбная котлета с рисом",
        "category": "main",
        "kind": "fish",
        "price": 320,
        "count": "280 г",
        "image": "images/fishrice.jpg"
    },
    {
        "keyword": "potato",
        "name": "Картофель с грибами",
        "category": "main",
        "kind": "veg",
        "price": 260,
        "count": "250 г",
        "image": "images/potato.jpg"
    },
    {
        "keyword": "cutlet",
        "name": "Котлеты с пюре",
        "category": "main",
        "kind": "meat",
        "price": 310,
        "count": "280 г",
        "image": "images/cutlet.jpg"
    },
    {
        "keyword": "shrimppasta",
        "name": "Паста с креветками",
        "category": "main",
        "kind": "fish",
        "price": 420,
        "count": "300 г",
        "image": "images/shrimppasta.jpg"
    },
    {
        "keyword": "pizza",
        "name": "Пицца Маргарита",
        "category": "main",
        "kind": "veg",
        "price": 390,
        "count": "350 г",
        "image": "images/pizza.jpg"
    },
    {
        "keyword": "caesar",
        "name": "Цезарь с курицей",
        "category": "salad",
        "kind": "meat",
        "price": 340,
        "count": "220 г",
        "image": "images/caesar.jpg"
    },
    {
        "keyword": "caprese",
        "name": "Капрезе",
        "category": "salad",
        "kind": "veg",
        "price": 290,
        "count": "180 г",
        "image": "images/caprese.jpg"
    },
    {
        "keyword": "tunasalad",
        "name": "Салат с тунцом",
        "category": "salad",
        "kind": "fish",
        "price": 430,
        "count": "230 г",
        "image": "images/tunasalad.jpg"
    },
    {
        "keyword": "saladwithegg",
        "name": "Овощной салат с яйцом",
        "category": "salad",
        "kind": "veg",
        "price": 250,
        "count": "200 г",
        "image": "images/saladwithegg.jpg"
    },
    {
        "keyword": "frenchfries1",
        "name": "Картофель фри с сырным соусом",
        "category": "salad",
        "kind": "veg",
        "price": 170,
        "count": "150 г",
        "image": "images/frenchfries1.jpg"
    },
    {
        "keyword": "frenchfries2",
        "name": "Картофель фри с кетчупом",
        "category": "salad",
        "kind": "veg",
        "price": 165,
        "count": "150 г",
        "image": "images/frenchfries2.jpg"
    },
    {
        "keyword": "apple-juice",
        "name": "Яблочный сок",
        "category": "drink",
        "kind": "cold",
        "price": 90,
        "count": "300 мл",
        "image": "images/apple-juice.jpg"
    },
    {
        "keyword": "orange-juice",
        "name": "Апельсиновый сок",
        "category": "drink",
        "kind": "cold",
        "price": 120,
        "count": "300 мл",
        "image": "images/orange-juice.jpg"
    },
    {
        "keyword": "carrot-juice",
        "name": "Морковный сок",
        "category": "drink",
        "kind": "cold",
        "price": 110,
        "count": "300 мл",
        "image": "images/carrot-juice.jpg"
    },
    {
        "keyword": "tea",
        "name": "Чёрный чай",
        "category": "drink",
        "kind": "hot",
        "price": 80,
        "count": "300 мл",
        "image": "images/tea.jpg"
    },
    {
        "keyword": "greentea",
        "name": "Зелёный чай",
        "category": "drink",
        "kind": "hot",
        "price": 85,
        "count": "300 мл",
        "image": "images/greentea.jpg"
    },
    {
        "keyword": "cappuccino",
        "name": "Капучино",
        "category": "drink",
        "kind": "hot",
        "price": 165,
        "count": "250 мл",
        "image": "images/cappuccino.jpg"
    },
    {
        "keyword": "baklava",
        "name": "Пахлава",
        "category": "dessert",
        "kind": "small",
        "price": 195,
        "count": "100 г",
        "image": "images/baklava.jpg"
    },
    {
        "keyword": "checheesecake",
        "name": "Чизкейк",
        "category": "dessert",
        "kind": "small",
        "price": 230,
        "count": "110 г",
        "image": "images/checheesecake.jpg"
    },
    {
        "keyword": "chocolatecheesecake",
        "name": "Шоколадный чизкейк",
        "category": "dessert",
        "kind": "small",
        "price": 245,
        "count": "110 г",
        "image": "images/chocolatecheesecake.jpg"
    },
    {
        "keyword": "chocolatecake",
        "name": "Шоколадный торт",
        "category": "dessert",
        "kind": "medium",
        "price": 280,
        "count": "180 г",
        "image": "images/chocolatecake.jpg"
    },
    {
        "keyword": "donuts2",
        "name": "Три пончика",
        "category": "dessert",
        "kind": "medium",
        "price": 310,
        "count": "210 г",
        "image": "images/donuts2.jpg"
    },
    {
        "keyword": "donuts",
        "name": "Шесть пончиков",
        "category": "dessert",
        "kind": "large",
        "price": 550,
        "count": "420 г",
        "image": "images/donuts.jpg"
    }
];

dishes.sort((a, b) => a.name.localeCompare(b.name, "ru"));
