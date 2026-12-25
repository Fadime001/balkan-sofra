
const menuItems = [
    {
        id: "shopska",
        name: "Shopska Salad",
        category: "Starters",
        description: "Fresh tomatoes, cucumbers and peppers topped with grated white cheese.",
        price: 150,
        prepTime: 10,
        photoPath: "images/shopska.jpg",
        recipe: [
            { ingredient: "Tomato", quantity: 120, unit: "g" },
            { ingredient: "Cucumber", quantity: 100, unit: "g" },
            { ingredient: "Bell Pepper", quantity: 50, unit: "g" },
            { ingredient: "White Cheese", quantity: 60, unit: "g" },
            { ingredient: "Onion", quantity: 20, unit: "g" },
            { ingredient: "Olive Oil", quantity: 10, unit: "ml" }
        ]
    },
    {
        id: "tarator",
        name: "Tarator",
        category: "Soups",
        description: "A refreshing cold yogurt soup with cucumber, garlic, walnuts and dill.",
        price: 130,
        prepTime: 10,
        photoPath: "images/tarator.jpg",
        recipe: [
            { ingredient: "Yogurt", quantity: 200, unit: "g" },
            { ingredient: "Cucumber", quantity: 80, unit: "g" },
            { ingredient: "Garlic", quantity: 5, unit: "g" },
            { ingredient: "Walnut", quantity: 15, unit: "g" },
            { ingredient: "Dill", quantity: 5, unit: "g" },
            { ingredient: "Water", quantity: 80, unit: "ml" }
        ]
    },
    {
        id: "begova-corba",
        name: "Begova Čorba",
        category: "Soups",
        description: "A comforting Bosnian chicken soup with okra, vegetables and a creamy finish.",
        price: 165,
        prepTime: 40,
        photoPath: "images/begova-corba.jpg",
        recipe: [
            { ingredient: "Chicken", quantity: 100, unit: "g" },
            { ingredient: "Okra", quantity: 40, unit: "g" },
            { ingredient: "Carrot", quantity: 40, unit: "g" },
            { ingredient: "Cream", quantity: 30, unit: "ml" },
            { ingredient: "Flour", quantity: 10, unit: "g" },
            { ingredient: "Water", quantity: 250, unit: "ml" }
        ]
    },
    {
        id: "ajvar",
        name: "Ajvar with Bread",
        category: "Starters",
        description: "A smoky roasted pepper and eggplant spread served with fresh bread.",
        price: 120,
        prepTime: 35,
        photoPath: "images/ajvar.jpg",
        recipe: [
            { ingredient: "Bell Pepper", quantity: 150, unit: "g" },
            { ingredient: "Eggplant", quantity: 70, unit: "g" },
            { ingredient: "Garlic", quantity: 5, unit: "g" },
            { ingredient: "Olive Oil", quantity: 15, unit: "ml" },
            { ingredient: "Bread", quantity: 100, unit: "g" }
        ]
    },
    {
        id: "cevapi",
        name: "Ćevapi",
        category: "Main Courses",
        description: "Juicy grilled minced beef rolls served with warm flatbread and chopped onions.",
        price: 320,
        prepTime: 25,
        photoPath: "images/cevapi.jpg",
        recipe: [
            { ingredient: "Ground Beef", quantity: 220, unit: "g" },
            { ingredient: "Onion", quantity: 50, unit: "g" },
            { ingredient: "Garlic", quantity: 5, unit: "g" },
            { ingredient: "Flatbread", quantity: 120, unit: "g" },
            { ingredient: "Salt", quantity: 3, unit: "g" }
        ]
    },
    {
        id: "pljeskavica",
        name: "Pljeskavica",
        category: "Main Courses",
        description: "A traditional Serbian grilled meat patty with onions and Balkan spices.",
        price: 340,
        prepTime: 25,
        photoPath: "images/pljeskavica.jpg",
        recipe: [
            { ingredient: "Ground Beef", quantity: 250, unit: "g" },
            { ingredient: "Onion", quantity: 40, unit: "g" },
            { ingredient: "Paprika", quantity: 4, unit: "g" },
            { ingredient: "Flatbread", quantity: 100, unit: "g" },
            { ingredient: "Salt", quantity: 3, unit: "g" }
        ]
    },
    {
        id: "sarma",
        name: "Sarma",
        category: "Main Courses",
        description: "Tender cabbage leaves filled with seasoned minced beef and rice.",
        price: 260,
        prepTime: 60,
        photoPath: "images/sarma.jpg",
        recipe: [
            { ingredient: "Cabbage", quantity: 180, unit: "g" },
            { ingredient: "Ground Beef", quantity: 120, unit: "g" },
            { ingredient: "Rice", quantity: 60, unit: "g" },
            { ingredient: "Onion", quantity: 30, unit: "g" },
            { ingredient: "Tomato Paste", quantity: 20, unit: "g" },
            { ingredient: "Olive Oil", quantity: 10, unit: "ml" }
        ]
    },
    {
        id: "moussaka",
        name: "Moussaka",
        category: "Main Courses",
        description: "Layers of roasted eggplant and minced beef topped with creamy béchamel sauce.",
        price: 290,
        prepTime: 55,
        photoPath: "images/moussaka.jpg",
        recipe: [
            { ingredient: "Eggplant", quantity: 180, unit: "g" },
            { ingredient: "Ground Beef", quantity: 130, unit: "g" },
            { ingredient: "Milk", quantity: 100, unit: "ml" },
            { ingredient: "Flour", quantity: 15, unit: "g" },
            { ingredient: "Butter", quantity: 15, unit: "g" },
            { ingredient: "Tomato Paste", quantity: 20, unit: "g" },
            { ingredient: "Olive Oil", quantity: 15, unit: "ml" }
        ]
    },
    {
        id: "tavce-gravce",
        name: "Tavče Gravče",
        category: "Main Courses",
        description: "Macedonian baked white beans with onions, peppers and aromatic paprika.",
        price: 220,
        prepTime: 60,
        photoPath: "images/tavce-gravce.jpg",
        recipe: [
            { ingredient: "Cooked White Beans", quantity: 220, unit: "g" },
            { ingredient: "Onion", quantity: 50, unit: "g" },
            { ingredient: "Bell Pepper", quantity: 60, unit: "g" },
            { ingredient: "Paprika", quantity: 5, unit: "g" },
            { ingredient: "Olive Oil", quantity: 15, unit: "ml" }
        ]
    },
    {
        id: "tave-kosi",
        name: "Tavë Kosi",
        category: "Main Courses",
        description: "An Albanian baked lamb dish with rice and a rich yogurt and egg topping.",
        price: 350,
        prepTime: 60,
        photoPath: "images/tave-kosi.jpg",
        recipe: [
            { ingredient: "Lamb", quantity: 200, unit: "g" },
            { ingredient: "Yogurt", quantity: 180, unit: "g" },
            { ingredient: "Egg", quantity: 1, unit: "pcs" },
            { ingredient: "Rice", quantity: 40, unit: "g" },
            { ingredient: "Butter", quantity: 15, unit: "g" },
            { ingredient: "Flour", quantity: 10, unit: "g" }
        ]
    },
    {
        id: "mici",
        name: "Mici",
        category: "Main Courses",
        description: "Romanian grilled minced meat rolls seasoned with garlic and traditional spices.",
        price: 310,
        prepTime: 25,
        photoPath: "images/mici.jpg",
        recipe: [
            { ingredient: "Ground Beef", quantity: 180, unit: "g" },
            { ingredient: "Ground Lamb", quantity: 60, unit: "g" },
            { ingredient: "Garlic", quantity: 8, unit: "g" },
            { ingredient: "Paprika", quantity: 3, unit: "g" },
            { ingredient: "Mustard", quantity: 25, unit: "g" },
            { ingredient: "Salt", quantity: 3, unit: "g" }
        ]
    },
    {
        id: "schnitzel",
        name: "Karađorđeva Schnitzel",
        category: "Main Courses",
        description: "A crispy Serbian rolled veal schnitzel filled with creamy kajmak.",
        price: 380,
        prepTime: 35,
        photoPath: "images/schnitzel.jpg",
        recipe: [
            { ingredient: "Veal", quantity: 220, unit: "g" },
            { ingredient: "Kajmak", quantity: 60, unit: "g" },
            { ingredient: "Egg", quantity: 1, unit: "pcs" },
            { ingredient: "Breadcrumbs", quantity: 50, unit: "g" },
            { ingredient: "Flour", quantity: 30, unit: "g" },
            { ingredient: "Cooking Oil", quantity: 30, unit: "ml" }
        ]
    },
    {
        id: "burek",
        name: "Burek",
        category: "Pastries",
        description: "Golden spiral pastry filled with seasoned minced beef and onions.",
        price: 195,
        prepTime: 40,
        photoPath: "images/burek.jpg",
        recipe: [
            { ingredient: "Filo Pastry", quantity: 150, unit: "g" },
            { ingredient: "Ground Beef", quantity: 120, unit: "g" },
            { ingredient: "Onion", quantity: 40, unit: "g" },
            { ingredient: "Butter", quantity: 25, unit: "g" },
            { ingredient: "Salt", quantity: 2, unit: "g" }
        ]
    },
    {
        id: "banitsa",
        name: "Banitsa",
        category: "Pastries",
        description: "Traditional Bulgarian flaky pastry filled with white cheese, eggs and yogurt.",
        price: 180,
        prepTime: 35,
        photoPath: "images/banitsa.jpg",
        recipe: [
            { ingredient: "Filo Pastry", quantity: 120, unit: "g" },
            { ingredient: "White Cheese", quantity: 90, unit: "g" },
            { ingredient: "Egg", quantity: 1, unit: "pcs" },
            { ingredient: "Yogurt", quantity: 50, unit: "g" },
            { ingredient: "Butter", quantity: 20, unit: "g" }
        ]
    },
    {
        id: "spanakopita",
        name: "Spanakopita",
        category: "Pastries",
        description: "Crispy Greek filo pastry filled with spinach, feta cheese and fresh herbs.",
        price: 185,
        prepTime: 35,
        photoPath: "images/spanakopita.jpg",
        recipe: [
            { ingredient: "Filo Pastry", quantity: 120, unit: "g" },
            { ingredient: "Spinach", quantity: 150, unit: "g" },
            { ingredient: "White Cheese", quantity: 70, unit: "g" },
            { ingredient: "Onion", quantity: 25, unit: "g" },
            { ingredient: "Dill", quantity: 5, unit: "g" },
            { ingredient: "Olive Oil", quantity: 20, unit: "ml" }
        ]
    },
    {
        id: "gibanica",
        name: "Gibanica",
        category: "Pastries",
        description: "A soft and golden Serbian layered pastry with cheese and eggs.",
        price: 190,
        prepTime: 40,
        photoPath: "images/gibanica.jpg",
        recipe: [
            { ingredient: "Filo Pastry", quantity: 130, unit: "g" },
            { ingredient: "White Cheese", quantity: 100, unit: "g" },
            { ingredient: "Egg", quantity: 1, unit: "pcs" },
            { ingredient: "Yogurt", quantity: 60, unit: "g" },
            { ingredient: "Cooking Oil", quantity: 15, unit: "ml" }
        ]
    },
    {
        id: "baklava",
        name: "Baklava",
        category: "Desserts",
        description: "Delicate layers of buttery filo pastry with crushed walnuts and sweet syrup.",
        price: 180,
        prepTime: 50,
        photoPath: "images/baklava.jpg",
        recipe: [
            { ingredient: "Filo Pastry", quantity: 80, unit: "g" },
            { ingredient: "Walnut", quantity: 50, unit: "g" },
            { ingredient: "Butter", quantity: 30, unit: "g" },
            { ingredient: "Sugar", quantity: 45, unit: "g" },
            { ingredient: "Water", quantity: 40, unit: "ml" }
        ]
    },
    {
        id: "trilece",
        name: "Trileçe",
        category: "Desserts",
        description: "A light sponge cake soaked in three kinds of milk and topped with caramel.",
        price: 195,
        prepTime: 60,
        photoPath: "images/trilece.jpg",
        recipe: [
            { ingredient: "Flour", quantity: 40, unit: "g" },
            { ingredient: "Egg", quantity: 1, unit: "pcs" },
            { ingredient: "Sugar", quantity: 35, unit: "g" },
            { ingredient: "Milk", quantity: 80, unit: "ml" },
            { ingredient: "Cream", quantity: 40, unit: "ml" },
            { ingredient: "Evaporated Milk", quantity: 40, unit: "ml" },
            { ingredient: "Caramel Sauce", quantity: 30, unit: "g" }
        ]
    },
    {
        id: "tufahije",
        name: "Tufahije",
        category: "Desserts",
        description: "A poached apple filled with walnuts and finished with whipped cream.",
        price: 170,
        prepTime: 30,
        photoPath: "images/tufahije.jpg",
        recipe: [
            { ingredient: "Apple", quantity: 180, unit: "g" },
            { ingredient: "Walnut", quantity: 40, unit: "g" },
            { ingredient: "Sugar", quantity: 35, unit: "g" },
            { ingredient: "Cream", quantity: 40, unit: "ml" },
            { ingredient: "Water", quantity: 150, unit: "ml" }
        ]
    },
    {
        id: "papanasi",
        name: "Papanași",
        category: "Desserts",
        description: "Romanian fried cheese doughnuts served with sour cream and berry jam.",
        price: 210,
        prepTime: 30,
        photoPath: "images/papanasi.jpg",
        recipe: [
            { ingredient: "Fresh Curd Cheese", quantity: 120, unit: "g" },
            { ingredient: "Flour", quantity: 70, unit: "g" },
            { ingredient: "Egg", quantity: 1, unit: "pcs" },
            { ingredient: "Sugar", quantity: 20, unit: "g" },
            { ingredient: "Sour Cream", quantity: 50, unit: "g" },
            { ingredient: "Berry Jam", quantity: 40, unit: "g" },
            { ingredient: "Cooking Oil", quantity: 25, unit: "ml" },
            { ingredient: "Baking Powder", quantity: 3, unit: "g" }
        ]
    }
];
