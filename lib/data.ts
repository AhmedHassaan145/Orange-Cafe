// ============================================
// EDIT THIS FILE to change everything on your site.
// No database — all data lives right here.
// ============================================

// ---------- CATEGORIES ----------
// These are the filter tabs on the menu.
// Add a new one like: { id: 'snacks', name: 'Snacks' },
export const categories = [
  { id: 'JUICES', name: 'Juices' },
  { id: 'MIXATO', name: 'MIXATO' },
  { id: 'SMOOTHIE', name: 'Smoothies' },
  { id: 'MILK SHAKES', name: 'Milk Shakes' },
  { id: 'CHOCO', name: 'Choco' },
  { id: 'ICED COFFEE', name: 'Iced Coffee' },
  { id: 'SUMMER EDITION', name: 'Summer Edition' },
  { id: 'HOT DRINK', name: 'Hot Drinks' },
  { id: 'HOT COFFEE', name: 'Hot Coffee' },
  { id: 'SOFT DRINK', name: 'Soft Drinks' },
  { id: 'COOKIES', name: 'Cookies' },
];

// ---------- PRODUCTS ----------
// Each product needs:
//   id: any short unique text (no spaces)
//   categoryId: must match one of the category ids above
//   name, description: the text shown on the card
//   price: the price in dollars, e.g. 4.5 = $4.50
//   image: the image URL. Put your own images in the "public" folder
//          and use "/my-photo.jpg" — or paste any full image link.
//   calories / prepTime: optional numbers (leave '' to hide)
//   details: optional extra text shown in the product popup
export const products = [
    {
      "id": "juices-orange",
      "categoryId": "JUICES",
      "name": "Orangee",
      "description": "Fresh squeezed orange juice.",
      "price": 70,
      "image": "/juices/orange.webp",
      "calories": 135,
      "prepTime": 10,
      "details": "Served cold, no added water."
    },
    {
      "id": "juices-date",
      "categoryId": "JUICES",
      "name": "Date",
      "description": "Rich, naturally sweet date juice.",
      "price": 70,
      "image": "/juices/dates.webp",
      "calories": 665,
      "prepTime": 10,
      "details": "Thick and filling."
    },
    {
      "id": "juices-watermelon",
      "categoryId": "JUICES",
      "name": "Watermelon",
      "description": "Light and refreshing watermelon juice.",
      "price": 70,
      "image": "/juices/watermallon.webp",
      "calories": 95,
      "prepTime": 10,
      "details": "Best on a hot day."
    },
    {
      "id": "juices-mango",
      "categoryId": "JUICES",
      "name": "Mango",
      "description": "Smooth, sweet mango juice.",
      "price": 80,
      "image": "/juices/mango.webp",
      "calories": 240,
      "prepTime": 10,
      "details": "Made from ripe mango."
    },
    {
      "id": "juices-strawberry",
      "categoryId": "JUICES",
      "name": "Strawberry",
      "description": "Fresh strawberry juice.",
      "price": 70,
      "image": "/juices/strawberry.webp",
      "calories": 65,
      "prepTime": 10,
      "details": "Sweet with a light tang."
    },
    {
      "id": "juices-guava",
      "categoryId": "JUICES",
      "name": "Guava",
      "description": "Creamy, fragrant guava juice.",
      "price": 70,
      "image": "/juices/guava.webp",
      "calories": 290,
      "prepTime": 10,
      "details": "A classic Egyptian favorite."
    },
    {
      "id": "juices-banana",
      "categoryId": "JUICES",
      "name": "Banana",
      "description": "Thick and creamy banana juice.",
      "price": 70,
      "image": "/juices/banana.webp",
      "calories": 425,
      "prepTime": 10,
      "details": "Smooth and energizing."
    },
    {
      "id": "juices-lemon",
      "categoryId": "JUICES",
      "name": "Lemon",
      "description": "Sharp, refreshing lemon juice.",
      "price": 60,
      "image": "/juices/lemon.webp",
      "calories": 100,
      "prepTime": 10,
      "details": "Cool and zesty."
    },
    {
      "id": "juices-mint-lemon",
      "categoryId": "JUICES",
      "name": "Mint Lemon",
      "description": "Lemon juice blended with fresh mint.",
      "price": 70,
      "image": "/juices/lemon-mint.webp",
      "calories": 100,
      "prepTime": 10,
      "details": "Cool, green and refreshing."
    },
    {
      "id": "mixato-tropical",
      "categoryId": "MIXATO",
      "name": "Tropical",
      "description": "Mango - Banana - Strawberry.",
      "price": 90,
      "image": "/mixato/TROPICAL.webp",
      "calories": 285,
      "prepTime": 10,
      "details": "A fruity, sweet mix."
    },
    {
      "id": "mixato-mangomelon",
      "categoryId": "MIXATO",
      "name": "Mangomelon",
      "description": "Mango - Watermelon.",
      "price": 90,
      "image": "/mixato/MANGOMELON.webp",
      "calories": 225,
      "prepTime": 10,
      "details": "Light and juicy."
    },
    {
      "id": "mixato-blozana-milk",
      "categoryId": "MIXATO",
      "name": "Blozana Milk",
      "description": "Date - Banana - Milk.",
      "price": 90,
      "image": "/mixato/BLOZANA MILK.webp",
      "calories": 620,
      "prepTime": 10,
      "details": "Creamy and filling."
    },
    {
      "id": "mixato-date-delight-lato",
      "categoryId": "MIXATO",
      "name": "Date Delight Lato",
      "description": "Date - Vanilla Flavor - Vanilla Ice - Milk.",
      "price": 95,
      "image": "/mixato/DATE DELIGHT LATO.webp",
      "calories": 555,
      "prepTime": 10,
      "details": "Rich, sweet and creamy."
    },
    {
      "id": "mixato-caribbean",
      "categoryId": "MIXATO",
      "name": "Caribbean",
      "description": "Pineapple - Mango - Banana.",
      "price": 95,
      "image": "/mixato/CARIBBEAN.webp",
      "calories": 315,
      "prepTime": 10,
      "details": "Sweet with a tropical taste."
    },
    {
      "id": "mixato-pina-colada",
      "categoryId": "MIXATO",
      "name": "Pina Colada",
      "description": "Pineapple - Coconut - Milk.",
      "price": 95,
      "image": "/mixato/PINA COLADA.webp",
      "calories": 590,
      "prepTime": 10,
      "details": "Smooth and tropical."
    },
    {
      "id": "mixato-special-mix",
      "categoryId": "MIXATO",
      "name": "Special Mix",
      "description": "Date - Pistachio - Frappe - Vanilla Ice Cream - Nuts.",
      "price": 130,
      "image": "/mixato/SPECIAL MIX.webp",
      "calories": 1085,
      "prepTime": 10,
      "details": "Our richest mix."
    },
    {
      "id": "smoothie-blueberry",
      "categoryId": "SMOOTHIE",
      "name": "Blueberry",
      "description": "Thick blueberry smoothie.",
      "price": 85,
      "image": "/smoothies/Blueberry.webp",
      "calories": 90,
      "prepTime": 10,
      "details": "Sweet and slightly tart."
    },
    {
      "id": "smoothie-raspberry",
      "categoryId": "SMOOTHIE",
      "name": "Raspberry",
      "description": "Thick raspberry smoothie.",
      "price": 85,
      "image": "/smoothies/Raspberry.webp",
      "calories": 90,
      "prepTime": 10,
      "details": "Bright and tangy."
    },
    {
      "id": "smoothie-mix-berries",
      "categoryId": "SMOOTHIE",
      "name": "Mix Berries",
      "description": "A smoothie of mixed berries.",
      "price": 85,
      "image": "/smoothies/Mix Berries.webp",
      "calories": 90,
      "prepTime": 10,
      "details": "Sweet and fruity."
    },
    {
      "id": "smoothie-passion-fruit",
      "categoryId": "SMOOTHIE",
      "name": "Passion Fruit",
      "description": "Tangy passion fruit smoothie.",
      "price": 85,
      "image": "/smoothies/Passion Fruit.webp",
      "calories": 90,
      "prepTime": 10,
      "details": "Fresh and exotic."
    },
    {
      "id": "smoothie-strawberry",
      "categoryId": "SMOOTHIE",
      "name": "Strawberry",
      "description": "Thick strawberry smoothie.",
      "price": 85,
      "image": "/smoothies/Strawberry-smoothie.webp",
      "calories": 105,
      "prepTime": 10,
      "details": "Sweet and refreshing."
    },
    {
      "id": "smoothie-mango-passion",
      "categoryId": "SMOOTHIE",
      "name": "Mango Passion",
      "description": "Mango and passion fruit smoothie.",
      "price": 90,
      "image": "/smoothies/Mango Passion.webp",
      "calories": 250,
      "prepTime": 10,
      "details": "Sweet with a tangy finish."
    },
    {
      "id": "smoothie-pink-lemonada",
      "categoryId": "SMOOTHIE",
      "name": "Pink Lemonada",
      "description": "(strawberry- lemon).",
      "price": 90,
      "image": "/smoothies/Pink Lemonada.webp",
      "calories": 155,
      "prepTime": 10,
      "details": "Cold and tangy."
    },
    {
      "id": "milk-shakes-Ice Coffee",
      "categoryId": "MILK SHAKES",
      "name": "Ice Coffee",
      "description": "Ice Coffee milkshake.",
      "price": 115,
      "image": "/milk-shakes/MILK SHAKES-ice coffe.webp",
      "calories": 560,
      "prepTime": 10,
      "details": "Sweet and creamy."
    },
    {
      "id": "milk-shakes-Ice Mocha",
      "categoryId": "MILK SHAKES",
      "name": "Ice Mocha",
      "description": "Ice Mocha milkshake.",
      "price": 120,
      "image": "/milk-shakes/MILK SHAKE-ice mocha.webp",
      "calories": 620,
      "prepTime": 10,
      "details": "Sweet and creamy."
    },
    {
      "id": "milk-shakes-strawberry",
      "categoryId": "MILK SHAKES",
      "name": "Strawberry",
      "description": "Strawberry milkshake.",
      "price": 115,
      "image": "/milk-shakes/MILK SHAKEStrawberry.webp",
      "calories": 475,
      "prepTime": 10,
      "details": "Sweet and creamy."
    },
    {
      "id": "milk-shakes-vanilla",
      "categoryId": "MILK SHAKES",
      "name": "Vanilla",
      "description": "Classic vanilla milkshake.",
      "price": 110,
      "image": "/milk-shakes/MILK SHAKEVanilla.webp",
      "calories": 550,
      "prepTime": 10,
      "details": "Smooth and sweet."
    },
    {
      "id": "milk-shakes-chocolate",
      "categoryId": "MILK SHAKES",
      "name": "Chocolate",
      "description": "Chocolate milkshake.",
      "price": 110,
      "image": "/milk-shakes/MILK SHAKEChocolate.webp",
      "calories": 600,
      "prepTime": 10,
      "details": "Thick and chocolatey."
    },
    {
      "id": "milk-shakes-twinkies-mango",
      "categoryId": "MILK SHAKES",
      "name": "Twinkies Mango",
      "description": "Mango milkshake with Twinkies.",
      "price": 120,
      "image": "/milk-shakes/MILK SHAKETwinkies Mango.webp",
      "calories": 720,
      "prepTime": 10,
      "details": "Sweet, fruity and creamy."
    },
    {
      "id": "milk-shakes-caramel",
      "categoryId": "MILK SHAKES",
      "name": "Caramel",
      "description": "Caramel milkshake.",
      "price": 120,
      "image": "/milk-shakes/MILK SHAKECaramel.webp",
      "calories": 665,
      "prepTime": 10,
      "details": "Sweet and buttery."
    },
    {
      "id": "milk-shakes-blueberry",
      "categoryId": "MILK SHAKES",
      "name": "Blueberry",
      "description": "Blueberry milkshake.",
      "price": 115,
      "image": "/milk-shakes/MILK SHAKEBlueberry.webp",
      "calories": 650,
      "prepTime": 10,
      "details": "Creamy with a fruity tang."
    },
    {
      "id": "choco-oreo",
      "categoryId": "CHOCO",
      "name": "Oreo",
      "description": "Chocolate shake with Oreo.",
      "price": 120,
      "image": "/choco/oreo.webp",
      "calories": 755,
      "prepTime": 10,
      "details": "Thick and crunchy."
    },
    {
      "id": "choco-kitkat",
      "categoryId": "CHOCO",
      "name": "Kitkat",
      "description": "Chocolate shake with Kitkat.",
      "price": 135,
      "image": "/choco/Kitkat.webp",
      "calories": 655,
      "prepTime": 10,
      "details": "Creamy with wafer bits."
    },
    {
      "id": "choco-twix",
      "categoryId": "CHOCO",
      "name": "Twix",
      "description": "Chocolate shake with Twix.",
      "price": 135,
      "image": "/choco/Twix.webp",
      "calories": 800,
      "prepTime": 10,
      "details": "Caramel and biscuit taste."
    },
    {
      "id": "choco-snickers",
      "categoryId": "CHOCO",
      "name": "Snickers",
      "description": "Chocolate shake with Snickers.",
      "price": 135,
      "image": "/choco/Snickers.webp",
      "calories": 800,
      "prepTime": 10,
      "details": "Peanut and caramel taste."
    },
    {
      "id": "iced-coffee-ice-mocha",
      "categoryId": "ICED COFFEE",
      "name": "Ice Mocha",
      "description": "Coffee and chocolate milkshake.",
      "price": 105,
      "image": "/iced-coffee/Ice Mocha .webp",
      "calories": 230,
      "prepTime": 10,
      "details": "Rich and creamy."
    },
    {
      "id": "iced-coffee-ice-latte",
      "categoryId": "ICED COFFEE",
      "name": "Ice Latte",
      "description": "Espresso with cold milk over ice.",
      "price": 95,
      "image": "/iced-coffee/Ice Latte.webp",
      "calories": 95,
      "prepTime": 10,
      "details": "Smooth and mild."
    },
    {
      "id": "iced-coffee-ice-americano",
      "categoryId": "ICED COFFEE",
      "name": "Ice Americano",
      "description": "Espresso with cold water over ice.",
      "price": 85,
      "image": "/iced-coffee/Ice Americano.webp",
      "calories": 5,
      "prepTime": 10,
      "details": "Strong and clean."
    },
    {
      "id": "iced-coffee-ice-macchiato",
      "categoryId": "ICED COFFEE",
      "name": "Ice Macchiato",
      "description": "Cold milk marked with espresso.",
      "price": 95,
      "image": "/iced-coffee/Ice Macchiato .webp",
      "calories": 65,
      "prepTime": 10,
      "details": "Bold with a creamy top."
    },
    {
      "id": "iced-coffee-ice-spanish",
      "categoryId": "ICED COFFEE",
      "name": "Ice Spanish",
      "description": "Iced latte with sweet condensed milk.",
      "price": 110,
      "image": "/iced-coffee/Ice Spanish.webp",
      "calories": 240,
      "prepTime": 10,
      "details": "Sweet and creamy."
    },
    {
      "id": "iced-coffee-ice-frappuccino",
      "categoryId": "ICED COFFEE",
      "name": "Ice Frappuccino",
      "description": "Blended iced coffee.",
      "price": 115,
      "image": "/iced-coffee/Ice Frappuccino.webp",
      "calories": 480,
      "prepTime": 10,
      "details": "Frosty and sweet."
    },
    {
      "id": "iced-coffee-ice-matcha",
      "categoryId": "ICED COFFEE",
      "name": "Ice Matcha",
      "description": "Matcha with cold milk over ice.",
      "price": 100,
      "image": "/iced-coffee/Ice Matcha.webp",
      "calories": 130,
      "prepTime": 10,
      "details": "Earthy and lightly sweet."
    },
    {
      "id": "summer-edition-sun-shine",
      "categoryId": "SUMMER EDITION",
      "name": "Sun Shine",
      "description": "A bright, fruity summer soda.",
      "price": 80,
      "image": "/summer-edition/Sun Shine.webp",
      "calories": 55,
      "prepTime": 10,
      "details": "Light and fizzy."
    },
    {
      "id": "summer-edition-mojito",
      "categoryId": "SUMMER EDITION",
      "name": "Mojito",
      "description": "Mint and lime sparkling mojito.",
      "price": 80,
      "image": "/summer-edition/Mojito.webp",
      "calories": 80,
      "prepTime": 10,
      "details": "Cool and minty."
    },
    {
      "id": "summer-edition-blue-hawai",
      "categoryId": "SUMMER EDITION",
      "name": "Blue Hawai",
      "description": "Blue tropical sparkling drink.",
      "price": 90,
      "image": "/summer-edition/Blue Hawai.webp",
      "calories": 100,
      "prepTime": 10,
      "details": "Sweet and fruity."
    },
    {
      "id": "summer-edition-blue-sky",
      "categoryId": "SUMMER EDITION",
      "name": "Blue Sky",
      "description": "Blue sparkling summer drink.",
      "price": 85,
      "image": "/summer-edition/Blue Sky.webp",
      "calories": 80,
      "prepTime": 10,
      "details": "Cool and refreshing."
    },
    {
      "id": "summer-edition-orange-soda",
      "categoryId": "SUMMER EDITION",
      "name": "Orange Soda",
      "description": "Orange, passion fruit, lemon and blue curacao.",
      "price": 95,
      "image": "/summer-edition/Orange Soda(orange - passion -.webp",
      "calories": 85,
      "prepTime": 10,
      "details": "Colorful and fizzy."
    },
    {
      "id": "summer-edition-soda-as-you-like",
      "categoryId": "SUMMER EDITION",
      "name": "Soda As You Like",
      "description": "Sparkling soda in your choice of flavor.",
      "price": 95,
      "image": "/summer-edition/soda as u like.webp",
      "calories": 260,
      "prepTime": 10,
      "details": "Pick from 4 flavours."
    },
    {
      "id": "summer-edition-red-bull-as-you-like",
      "categoryId": "SUMMER EDITION",
      "name": "Red Bull As You Like",
      "description": "Red Bull with your choice of flavor.",
      "price": 125,
      "image": "/summer-edition/redbull as u like.webp",
      "calories": 210,
      "prepTime": 10,
      "details": "Pick from 4 flavours."
    },
    {
      "id": "hot-drink-flat-white",
      "categoryId": "HOT DRINK",
      "name": "Flat White",
      "description": "Espresso with velvety steamed milk.",
      "price": 80,
      "image": "/hot-drinks/Flat White.webp",
      "calories": 55,
      "prepTime": 10,
      "details": "Strong and smooth."
    },
    {
      "id": "hot-drink-mocha",
      "categoryId": "HOT DRINK",
      "name": "Mocha",
      "description": "Espresso, chocolate and steamed milk.",
      "price": 100,
      "image": "/hot-drinks/Mocha.webp",
      "calories": 270,
      "prepTime": 10,
      "details": "Rich and chocolatey."
    },
    {
      "id": "hot-drink-americano",
      "categoryId": "HOT DRINK",
      "name": "Americano",
      "description": "Espresso topped with hot water.",
      "price": 65,
      "image": "/hot-drinks/Americano.webp",
      "calories": 5,
      "prepTime": 10,
      "details": "Simple and strong."
    },
    {
      "id": "hot-drink-turkish-coffee",
      "categoryId": "HOT DRINK",
      "name": "Turkish Coffee",
      "description": "Traditional Turkish coffee.",
      "price": 30,
      "image": "/hot-drinks/Turkish Coffee.webp",
      "calories": 5,
      "prepTime": 10,
      "details": "Single 30 / Double 45."
    },
    {
      "id": "hot-drink-french-coffee",
      "categoryId": "HOT DRINK",
      "name": "French Coffee",
      "description": "Smooth coffee with milk and cream.",
      "price": 50,
      "image": "/hot-drinks/french coffe.webp",
      "calories": 95,
      "prepTime": 10,
      "details": "Mild and creamy."
    },
    {
      "id": "hot-drink-hazelnut-coffee",
      "categoryId": "HOT DRINK",
      "name": "Hazelnut Coffee",
      "description": "Coffee with hazelnut flavor.",
      "price": 55,
      "image": "/hot-drinks/Hazelnut Coffee.webp",
      "calories": 170,
      "prepTime": 10,
      "details": "Sweet and nutty."
    },
    {
      "id": "hot-drink-nescafe",
      "categoryId": "HOT DRINK",
      "name": "Nescafe",
      "description": "Classic Nescafe.",
      "price": 65,
      "image": "/hot-drinks/nescafe.webp",
      "calories": 100,
      "prepTime": 10,
      "details": "Hot and quick."
    },
    {
      "id": "hot-drink-tea",
      "categoryId": "HOT DRINK",
      "name": "Tea",
      "description": "Hot black tea.",
      "price": 20,
      "image": "/hot-drinks/tea.webp",
      "calories": 2,
      "prepTime": 10,
      "details": "Classic and simple."
    },
    {
      "id": "hot-drink-flavored-tea",
      "categoryId": "HOT DRINK",
      "name": "Flavored Tea",
      "description": "Hot tea with added flavor.",
      "price": 25,
      "image": "/hot-drinks/Flavored Tea.webp",
      "calories": 2,
      "prepTime": 10,
      "details": "Aromatic and warm."
    },
    {
      "id": "hot-drink-Anise",
      "categoryId": "HOT DRINK",
      "name": "Anise",
      "description": "Hot anise tea.",
      "price": 25,
      "image": "/hot-drinks/Anise.webp",
      "calories": 2,
      "prepTime": 10,
      "details": "Hot herbal drink."
    },
    {
      "id": "hot-drink-mint",
      "categoryId": "HOT DRINK",
      "name": "Mint",
      "description": "Hot mint tea.",
      "price": 25,
      "image": "/hot-drinks/mint .webp",
      "calories": 2,
      "prepTime": 10,
      "details": "Hot herbal drink."
    },
    {
      "id": "hot-drink-ginger",
      "categoryId": "HOT DRINK",
      "name": "Ginger",
      "description": "Hot ginger tea.",
      "price": 25,
      "image": "/hot-drinks/ginger .webp",
      "calories": 5,
      "prepTime": 10,
      "details": "Hot herbal drink."
    },
    {
      "id": "hot-drink-hibiscus",
      "categoryId": "HOT DRINK",
      "name": "Hibiscus",
      "description": "Hot hibiscus tea.",
      "price": 25,
      "image": "/hot-drinks/hibiscus .webp",
      "calories": 2,
      "prepTime": 10,
      "details": "Hot herbal drink."
    },
    {
      "id": "hot-drink-cinnamon",
      "categoryId": "HOT DRINK",
      "name": "Cinnamon",
      "description": "Hot cinnamon tea.",
      "price": 25,
      "image": "/hot-drinks/cinnamon.webp",
      "calories": 2,
      "prepTime": 10,
      "details": "Hot herbal drink."
    },
    {
      "id": "hot-coffee-cappuccino",
      "categoryId": "HOT COFFEE",
      "name": "Cappuccino",
      "description": "Espresso with steamed milk and foam.",
      "price": 80,
      "image": "/hot-coffee/Cappuccino.webp",
      "calories": 130,
      "prepTime": 10,
      "details": "Light and frothy."
    },
    {
      "id": "hot-coffee-latte",
      "categoryId": "HOT COFFEE",
      "name": "Latte",
      "description": "Espresso with steamed milk.",
      "price": 85,
      "image": "/hot-coffee/Latte.webp",
      "calories": 180,
      "prepTime": 10,
      "details": "Smooth and creamy."
    },
    {
      "id": "hot-coffee-espresso",
      "categoryId": "HOT COFFEE",
      "name": "Espresso",
      "description": "Strong, concentrated coffee shot.",
      "price": 45,
      "image": "/hot-coffee/Espresso .webp",
      "calories": 0,
      "prepTime": 10,
      "details": "Single 45 / Double 60."
    },
    {
      "id": "hot-coffee-macchiato",
      "categoryId": "HOT COFFEE",
      "name": "Macchiato",
      "description": "Espresso with a touch of milk foam.",
      "price": 60,
      "image": "/hot-coffee/Macchiato.webp",
      "calories": 25,
      "prepTime": 10,
      "details": "Bold and small."
    },
    {
      "id": "hot-coffee-cortado",
      "categoryId": "HOT COFFEE",
      "name": "Cortado",
      "description": "Espresso cut with warm milk.",
      "price": 75,
      "image": "/hot-coffee/Cortado.webp",
      "calories": 35,
      "prepTime": 10,
      "details": "Balanced and smooth."
    },
    {
      "id": "hot-coffee-matcha-latte",
      "categoryId": "HOT COFFEE",
      "name": "Matcha Latte",
      "description": "Matcha with steamed milk.",
      "price": 85,
      "image": "/hot-coffee/Matcha Latte.webp",
      "calories": 140,
      "prepTime": 10,
      "details": "Earthy and creamy."
    },
    {
      "id": "hot-coffee-hot-chocolate",
      "categoryId": "HOT COFFEE",
      "name": "Hot Chocolate",
      "description": "Warm, rich chocolate drink.",
      "price": 70,
      "image": "/hot-coffee/Hot Chocolate.webp",
      "calories": 435,
      "prepTime": 10,
      "details": "Thick and comforting."
    },
    {
      "id": "hot-coffee-hot-chocolate-oreo",
      "categoryId": "HOT COFFEE",
      "name": "Hot Chocolate Oreo",
      "description": "Hot chocolate with Oreo.",
      "price": 80,
      "image": "/hot-coffee/Hot Chocolate Oreo.webp",
      "calories": 335,
      "prepTime": 10,
      "details": "Sweet with cookie crumbs."
    },
    {
      "id": "hot-coffee-spanish-latte",
      "categoryId": "HOT COFFEE",
      "name": "Spanish Latte",
      "description": "Latte with sweet condensed milk.",
      "price": 105,
      "image": "/hot-coffee/Latte.webp",
      "calories": 305,
      "prepTime": 10,
      "details": "Sweet and creamy."
    },
    {
      "id": "soft-drink-red-bull",
      "categoryId": "SOFT DRINK",
      "name": "Red Bull",
      "description": "Red Bull energy drink.",
      "price": 80,
      "image": "/soft-drinks/redbull.webp",
      "calories": 112,
      "prepTime": 10,
      "details": "Served cold."
    },
    {
      "id": "soft-drink-pepsi",
      "categoryId": "SOFT DRINK",
      "name": "Pepsi",
      "description": "Pepsi soft drink.",
      "price": 30,
      "image": "/soft-drinks/pepsi.webp",
      "calories": 139,
      "prepTime": 10,
      "details": "Served cold."
    },
    {
      "id": "soft-drink-seven-up",
      "categoryId": "SOFT DRINK",
      "name": "Seven Up",
      "description": "Seven Up soft drink.",
      "price": 30,
      "image": "/soft-drinks/seven up.webp",
      "calories": 132,
      "prepTime": 10,
      "details": "Served cold."
    },
    {
      "id": "soft-drink-water",
      "categoryId": "SOFT DRINK",
      "name": "Water",
      "description": "Bottled water.",
      "price": 15,
      "image": "/soft-drinks/watter.webp",
      "calories": 0,
      "prepTime": 10,
      "details": "Served cold."
    },
    {
      "id": "soft-drink-extra-flavour",
      "categoryId": "SOFT DRINK",
      "name": "Extra Flavour",
      "description": "An extra flavor for your drink.",
      "price": 20,
      "image": "/soft-drinks/extraflavour.webp",
      "calories": 250,
      "prepTime": 10,
      "details": "cherry , rasberry , blueberry , mix berry , strawberry , pineapple , passion fruit , peach"
    },
    {
      "id": "soft-drink-nuts",
      "categoryId": "SOFT DRINK",
      "name": "Nuts",
      "description": "Extra nuts for your drink.",
      "price": 40,
      "image": "/soft-drinks/nuts.webp",
      "calories": 60,
      "prepTime": 10,
      "details": "Add-on."
    },
    {
      "id": "soft-drink-ice-cup",
      "categoryId": "SOFT DRINK",
      "name": "Ice Cup",
      "description": "A cup of ice.",
      "price": 10,
      "image": "/soft-drinks/icecup.webp",
      "calories": 0,
      "prepTime": 10,
      "details": "Add-on."
    },
    {
      "id": "cookies-original",
      "categoryId": "COOKIES",
      "name": "Original Cookie",
      "description": "Classic cookies with chocolate chips.",
      "price": 25,
      "image": "/cookies/original.webp"
    },
    {
      "id": "cookies-triple-chocolate",
      "categoryId": "COOKIES",
      "name": "Triple Chocolate Cookie",
      "description": "Cookie with three kinds of chocolate.",
      "price": 25,
      "image": "/cookies/triple-chocolate.webp"
    },
    {
      "id": "cookies-coffee",
      "categoryId": "COOKIES",
      "name": "Coffee Cookie",
      "description": "Coffee-flavored cookie.",
      "price": 25,
      "image": "/cookies/coffe.webp"
    },
    {
      "id": "cookies-kunafa-pistachio",
      "categoryId": "COOKIES",
      "name": "Kunafa Pistachio",
      "description": "Kunafa and pistachio cookie.",
      "price": 25,
      "image": "/cookies/kunafapistachio.webp"
    },
    {
      "id": "cookies-lotus",
      "categoryId": "COOKIES",
      "name": "Lotus Cookie",
      "description": "Lotus-flavored cookie.",
      "price": 25,
      "image": "/cookies/lotus.webp"
    },
    {
      "id": "cookies-pecan",
      "categoryId": "COOKIES",
      "name": "Pecan Cookie",
      "description": "Pecan cookie.",
      "price": 25,
      "image": "/cookies/pecan.webp"
    },
    {
      "id": "cookies-pistachio",
      "categoryId": "COOKIES",
      "name": "Pistachio Cookie",
      "description": "Pistachio cookie.",
      "price": 25,
      "image": "/cookies/pistachio.webp"
    },
    {
      "id": "cookies-red-velvet",
      "categoryId": "COOKIES",
      "name": "Red Velvet Cookie",
      "description": "Red velvet cookie.",
      "price": 25,
      "image": "/cookies/red velvet.webp"
    }
  ];

// ---------- BRANCHES ----------
// mapEmbedUrl is for the branch map iframe.
export type Branch = {
  id: string;
  city: string;
  cityAr?: string;
  name: string;
  nameAr?: string;
  address?: string;
  addressAr?: string;
  phone?: string;
  phoneAr?: string;
  hours?: string;
  hoursAr?: string;
  mapEmbedUrl?: string;
};

export const branches: Branch[] = [
  {
    id: 'ramadan-branch-1',
    city: '10th of Ramadan',
    cityAr: 'مدينة العاشر من رمضان',
    name: 'Madina-Branch ',
    nameAr: 'فرع المدينة',
    address: 'neighborhood 4 behind beside Misr petrol  , 10th of Ramadan City, Sharqia Governorate',
    addressAr: 'المجاوره ٤ بجوار بنزينه مصر للبترول ، مدينة العاشر من رمضان، محافظة الشرقية',
    phone: '+20 10 05104205',
    phoneAr: '٠١٠٠٥١٠٤٢٠٥',
    hours: '24 Hours',
    hoursAr: 'على مدار ٢٤ ساعة',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d1534.195075333004!2d31.741635528338872!3d30.28808292667117!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzDCsDE3JzE2LjIiTiAzMcKwNDQnMjYuNyJF!5e1!3m2!1sen!2seg!4v1796831913282!5m2!1sen!2seg',
  },
  {
    id: 'ramadan-branch-2',
    city: '10th of Ramadan',
    cityAr: 'مدينة العاشر من رمضان',
    name: 'Hyper one-Branch ',
    nameAr: 'فرع هايبر وان',
      address: 'محل 6, Hyper One، كم 52، داخل Ismailia Desert Rd, 10th of Ramadan City 1, Al-Sharqia Governorate 7067101',
    addressAr: 'محل ٦، هايبر وان، كم ٥٢، داخل طريق الإسماعيلية الصحراوي، مدينة العاشر من رمضان ١، محافظة الشرقية ٧٠٦٧١٠١',
    phone: '+20 10 05104205',
    phoneAr: '٠١٠٠٥١٠٤٢٠٥',
    hours: 'All Days: 8:00am – 3:00am',
    hoursAr: 'يوميًا: ٨ صباحًا – ٣ صباحًا',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3837.2809466134327!2d31.724546000000004!3d30.2421869!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1457fd2647d21279%3A0xd0999e0112b0a7e5!2z2YPYp9mB2YrYqSDYp9mI2LHZhtisINmB2LHYuSDZh9in2YrYqNixINmI2KfZhg!5e1!3m2!1sen!2seg!4v1796485415051!5m2!1sen!2seg ',
  },
  {
    id: 'ramadan-branch-3',
    city: '10th of Ramadan',
    cityAr: 'مدينة العاشر من رمضان',
    name: '19-Branch',
    nameAr: 'فرع ١٩',
      address: 'neighborhood 19 behind Al-Rowwad Club, 10th of Ramadan City, Sharqia Governorate, Egypt',
    addressAr: 'المجاوره ١٩ خلف نادي الرواد، مدينة العاشر من رمضان، محافظة الشرقية، مصر',
    phone: '+20 10 05104205',
    phoneAr: '٠١٠٠٥١٠٤٢٠٥',
    hours: ' 8:00am – 3:00am',
    hoursAr: '٨ صباحًا – ٣ صباحًا',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3068.523258735149!2d31.750947575563302!3d30.283827174803474!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzDCsDE3JzAxLjgiTiAzMcKwNDUnMTIuNyJF!5e1!3m2!1sen!2seg!4v1796832644124!5m2!1sen!2seg',
  },
  {
    id: 'el-shorouk-branch-1',
    city: 'El Shorouk',
    cityAr: 'مدينة الشروق',
    name: 'BUE-Branch',
    nameAr: 'فرع الجامعة البريطانية',
    address: 'El Shorouk BUE-University Beside BUE library, El Shorouk City, Cairo, Egypt',
    addressAr: 'الجامعة البريطانية في مصر، بجوار مكتبة الجامعة، مدينة الشروق، القاهرة، مصر',
    phone: '+20 10 05104205',
    phoneAr: '٠١٠٠٥١٠٤٢٠٥',
    hours: '8:00am – 4:00pm',
    hoursAr: '٨ صباحًا – ٤ مساءً',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d480.2621638720678!2d31.60983880178133!3d30.11860517803581!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14581d0057149889%3A0x5f68984d2557c7b!2sOrange!5e1!3m2!1sen!2seg!4v1796486604450!5m2!1sen!2seg ',
  },
];
