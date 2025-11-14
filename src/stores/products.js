import { ref } from 'vue'

// In a real app, you'd fetch this from a backend/CMS
// We'll just define it here for now.
export const allProducts = ref([
  {
    id: 1,
    name: "Nigerian Butter Cookies",
    price: 2500,
    description: "Rich, melt-in-the-mouth butter cookies made with pure butter, sugar, and vanilla — a staple in Nigerian bakeries.",
    image: "https://i.ytimg.com/vi/kf796R3swBk/maxresdefault.jpg"
  },
  {
    id: 2,
    name: "Coconut Cookie Crisps",
    price: 2200,
    description: "Crispy cookies infused with desiccated coconut for a tropical Nigerian flavor twist.",
    image: "https://images.food52.com/MATcQBsHFXkZ8AXbjkHhagzRsmE=/755844c6-da9a-4a7f-8844-1ab303ae49ff--2015-1119_nigerian-coconut-cookie-crisps_linda-xiao-249.jpg"
  },
  {
    id: 3,
    name: "Garri Cookies",
    price: 2000,
    description: "A creative cookie made using garri (cassava flakes), blended with oats, brown sugar, and peanuts — uniquely Nigerian.",
    image: "https://i0.wp.com/www.1qfoodplatter.com/wp-content/uploads/2015/11/garri-cookies.jpg?ssl=1"
  },
  {
    id: 4,
    name: "Meat Pie",
    price: 1200,
    description: "Golden flaky pastry stuffed with spiced minced beef, potatoes, and carrots — one of Nigeria’s favorite snacks.",
    image: "/assets/meat pie.webp",
  },
  {
    id: 5,
    name: "Fish Roll",
    price: 1000,
    description: "A delicious deep-fried pastry roll filled with spicy, seasoned fish — crisp outside and soft inside.",
    image: "../assets/FishRoll.jpeg",
  },
  {
    id: 6,
    name: "Nigerian Doughnut",
    price: 800,
    description: "Soft, fluffy doughnuts with a rich, buttery flavor — perfect for breakfast or tea time.",
    image: "/assets/Nigerian-Doughnut-Recipe.jpg"
  },
  {
    id: 7,
    name: "Puff Puff",
    price: 500,
    description: "Sweet, deep-fried dough balls with a light, airy texture — a classic Nigerian street and bakery snack.",
    image: "/assets/Puff Puff.jpg"
  },
  {
    id: 8,
    name: "Scotch Egg",
    price: 1500,
    description: "A boiled egg wrapped in spiced sausage meat, breaded, and fried till golden brown.",
    image: "/assets/Scotch Egg.jpg"
  },
  {
    id: 9,
    name: "Nigerian Chin Chin",
    price: 1000,
    description: "Crunchy, bite-sized fried pastries flavored with nutmeg and milk — a festive Nigerian favorite.",
    image: "/assets/Nigerian Chin Chin.PNG"
  },
  {
    id: 10,
    name: "Banana Bread",
    price: 3000,
    description: "Moist and flavorful banana loaf baked with ripe Nigerian bananas and a touch of spice.",
    image: "/assets/Banana Bread.jpg"
  },
  {
    id: 11,
    name: "Red Velvet Cake Slice",
    price: 2500,
    description: "A rich, moist red velvet cake layered with smooth cream cheese frosting — Nigerian bakery classic.",
    image: "https://saltlagos.com/cdn/shop/products/Salt-Lagos-Products-White-Cake-Slice_600x.jpg?v=1634263493"
  },
  {
    id: 12,
    name: "Chocolate Fudge Cake",
    price: 2800,
    description: "Decadent chocolate cake with fudge layers, loved across Nigerian cafés and bakeries.",
    image: "https://cakesandcream.ng/wp-content/uploads/2024/01/butter.jpg"
  },
  {
    id: 13,
    name: "Fruit Cake",
    price: 3500,
    description: "Dense, aromatic cake filled with soaked fruits and nuts — a festive Nigerian tradition.",
    image: "/assets/Fruit Cake.jpg"
  },
  {
    id: 14,
    name: "Vanilla Cupcake",
    price: 1000,
    description: "Soft, buttery cupcakes topped with vanilla buttercream — simple, elegant, and Nigerian-baked.",
    image: "https://daintyaffairs.com/wp-content/uploads/2023/07/IMG_4247a-scaled-300x300.jpg"
  },
  {
    id: 15,
    name: "Coconut Bread",
    price: 2500,
    description: "Soft, sweet loaf bread infused with coconut milk and flakes — popular in Lagos bakeries.",
    image: "/assets/Coconut Bread.jpg"
  },
  {
    id: 16,
    name: "Agege Bread",
    price: 700,
    description: "Traditional Nigerian soft white loaf — dense yet fluffy, loved for its nostalgic taste.",
    image: "/assets/Agege Bread.jpg"
  },
  {
    id: 17,
    name: "Suya Spiced Biscuit",
    price: 1800,
    description: "Crunchy savoury biscuit with a hint of suya spice — a modern Nigerian fusion snack.",
    image: "/assets/Suya Spiced Biscuit.jpg"
  },
  {
    id: 18,
    name: "Butter Coconut Biscuit",
    price: 1500,
    description: "Classic butter biscuit with shredded coconut, crispy and buttery — common in Nigerian supermarkets.",
    image: "https://freshtodommot.com/cdn/shop/products/haansbro-nice-coconut-biscuits-57-g_grande.jpg"
  },
  {
    id: 19,
    name: "Peanut Burger",
    price: 1200,
    description: "Sweet, crunchy coated peanuts — a Nigerian favorite made from groundnuts and flour batter.",
    image: "/assets/Peanut Burger.jpg"
  },
  {
    id: 20,
    name: "Butter Shortbread",
    price: 2300,
    description: "Premium shortbread cookies made locally with butter and sugar — Nigerian bakery indulgence.",
    image: "https://shoprite.ng/wp-content/uploads/2023/04/Cookies-Butter-Royal-Dansk-454G-Pack-3399.99-300x300.jpg"
  },
  {
    id: 21,
    name: "Palm Kernel Cookies",
    price: 1800,
    description: "Crunchy cookies infused with roasted palm kernel bits for a nutty Nigerian flavor.",
    image: "/assets/Palm Kernel Cookies.jpg"
  },
  {
    id: 22,
    name: "Plantain Bread",
    price: 2700,
    description: "Moist banana-style bread made with ripe plantains, butter, and spices — a healthy Nigerian twist.",
    image: "/assets/Plantain Bread.jpg"
  },
  {
    id: 23,
    name: "Coconut Candy Balls",
    price: 1200,
    description: "Sweet chewy coconut confections made from grated coconut and caramelized sugar.",
    image: "https://www.yummymedley.com/wp-content/uploads/2020/06/Coconut-Candy-17.jpg"
  },
  {
    id: 24,
    name: "Yam Pie",
    price: 1500,
    description: "Savory baked pie with mashed yam and minced meat filling — unique to Nigerian kitchens.",
    image: "/assets/Yam Pie.jpg"
  },
  {
    id: 25,
    name: "Oatmeal Cookies",
    price: 2000,
    description: "Soft-baked oatmeal cookies with raisins and cinnamon — a wholesome Nigerian treat.",
    image: "/assets/Oatmeal Cookies.jpg"
  },
  {
    id: 26,
    name: "Nigerian Sponge Cake",
    price: 2500,
    description: "Soft, airy vanilla sponge cake — simple and loved for birthdays and tea time.",
    image: "/assets/Nigerian Sponge Cake.jpg"
  },
  {
    id: 27,
    name: "Meat Pie Deluxe",
    price: 1500,
    description: "Larger, richly filled version of the classic meat pie, with buttery crust and juicy filling.",
    image: "/assets/Meat Pie Deluxe.jpg"
  },
  {
    id: 28,
    name: "Pineapple Upside Down Cake",
    price: 3000,
    description: "Moist cake topped with caramelized pineapple slices — tropical and Nigerian-inspired.",
    image: "/assets/Pineapple Upside Down Cake.jpg"
  },
  {
    id: 29,
    name: "Lemon Butter Cookies",
    price: 2000,
    description: "Soft, zesty butter cookies with a refreshing lemon flavor — light and crisp.",
    image: "/assets/Lemon Butter Cookies.jpg"
  },
  {
    id: 30,
    name: "Shortbread Fingers",
    price: 1800,
    description: "Classic buttery shortbread biscuits — Nigerian-produced version of the British favorite.",
    image: "https://shoprite.ng/wp-content/uploads/2023/04/Cookies-Butter-Danish-Royal-Dansk-125G-1199.99.jpg"
  },
  {
    id: 31,
    name: "Carrot Cake",
    price: 3200,
    description: "Moist and mildly spiced carrot cake with crushed pineapple and cream cheese frosting.",
    image: "https://saltlagos.com/cdn/shop/products/Salt-Lagos-2022-16-Products-Victorian-Sponge-Cake_1735x.jpg"
  },
  {
    id: 32,
    name: "Butter Bread",
    price: 1500,
    description: "Soft, slightly sweet loaf bread made with rich butter — a breakfast favorite in Nigeria.",
    image: "/assets/Butter Bread.PNG"
  },
  {
    id: 33,
    name: "Suya Puff",
    price: 1300,
    description: "Crispy puff pastry bites seasoned with suya spice blend for a savory Nigerian twist.",
    image: "/assets/Suya Puff.jpg"
  },
  {
    id: 34,
    name: "Sweet Potato Bread",
    price: 2500,
    description: "Soft, mildly sweet loaf made with mashed sweet potatoes — rich in color and flavor.",
    image: "/assets/Sweet Potato Bread.jpg"
  },
  {
    id: 35,
    name: "Peanut Cookies",
    price: 1800,
    description: "Crispy cookies made with groundnuts, sugar, and flour — nutty, crunchy, and loved locally.",
    image: "/assets/Peanut Cookies.jpg"
  },
  {
    id: 36,
    name: "Chocolate Chip Cookies",
    price: 2200,
    description: "Soft, chewy cookies loaded with chocolate chips — Nigerian bakery version of a global favorite.",
    image: "/assets/Chocolate Chip Cookies.jpg"
  },
  {
    id: 37,
    name: "Custard Tart",
    price: 2000,
    description: "Smooth vanilla custard baked in buttery tart shells — Nigerian pastry delight.",
    image: "/assets/Custard Tart.jpg"
  },
  {
    id: 38,
    name: "Coconut Muffins",
    price: 1800,
    description: "Soft, fluffy muffins made with coconut milk and flakes — light, moist, and tropical.",
    image: "/assets/Coconut Muffins.jpg"
  },
  {
    id: 39,
    name: "Meat Sausage Roll",
    price: 1000,
    description: "Flaky pastry filled with spiced minced meat — a bakery staple across Nigeria.",
    image: "/assets/Meat Sausage Roll.jpg"
  },
  {
    id: 40,
    name: "Pound Cake",
    price: 2800,
    description: "Rich, buttery pound cake with dense texture — baked fresh in Nigerian bakeries.",
    image: "/assets/Pound Cake.jpg"
  },
  {
    id: 41,
    name: "Coconut Macaroons",
    price: 2000,
    description: "Golden-brown coconut cookies that are chewy inside and crisp on the edges.",
    image: "https://www.yummymedley.com/wp-content/uploads/2020/06/Coconut-Candy-17.jpg"
  },
  {
    id: 42,
    name: "Jam-Filled Biscuits",
    price: 1500,
    description: "Sweet sandwich biscuits filled with fruity jam — locally made and loved by kids.",
    image: "assets/Jam-Filled Biscuits.jpg"
  },
  {
    id: 43,
    name: "Vanilla Swiss Roll",
    price: 2800,
    description: "Soft vanilla sponge rolled with creamy filling — a light Nigerian bakery dessert.",
    image: "https://saltlagos.com/cdn/shop/products/SaltLagosTreats-8_600x.jpg"
  },
  {
    id: 44,
    name: "Chocolate Cupcake",
    price: 1200,
    description: "Soft chocolate cupcakes topped with creamy frosting — rich and indulgent.",
    image: "https://daintyaffairs.com/wp-content/uploads/2023/07/bday-girl.jpeg"
  },
  {
    id: 45,
    name: "Buns",
    price: 700,
    description: "Crispy on the outside and fluffy inside, Nigerian buns are a fried snack similar to puff puff.",
    image: "/assets/Buns.jpg"
  },
  {
    id: 46,
    name: "Meat Pizza Slice",
    price: 2500,
    description: "Soft, cheesy pizza slice topped with spiced Nigerian-style beef and peppers.",
    image: "/assets/Meat Pizza Slice.jpg"
  },
  {
    id: 47,
    name: "Ginger Cookies",
    price: 1800,
    description: "Crisp ginger-spiced cookies with warm flavor — perfect for tea time.",
    image: "/assets/Ginger Cookies.jpg"
  },
  {
    id: 48,
    name: "Custard Cream Cake",
    price: 3000,
    description: "Soft vanilla cake layered with creamy custard filling — light and elegant.",
    image: "https://cakesandcream.ng/wp-content/uploads/2023/11/tint-1.jpg"
  },
  {
    id: 49,
    name: "Brown Bread",
    price: 1500,
    description: "Whole wheat Nigerian bread — soft, healthy, and mildly sweetened.",
    image: "/assets/Brown Bread.jpg"
  },
  {
    id: 50,
    name: "Coconut Chin Chin",
    price: 1000,
    description: "Traditional Nigerian chin chin flavored with coconut milk and flakes for a tropical twist.",
    image: "/assets/coconut chin chin.PNG"
  },
  {
    id: 51,
    name: "Egg Roll",
    price: 800,
    description: "Deep-fried dough ball wrapped around a boiled egg — common in Nigerian bakeries.",
    image: "/assets/Egg Roll.jpg"
  },
  {
    id: 52,
    name: "Chocolate Marble Cake",
    price: 3200,
    description: "Moist marble cake swirled with chocolate and vanilla — visually appealing and delicious.",
    image: "/assets/Chocolate Marble Cake.jpg"
  },
  {
    id: 53,
    name: "Lemon Drizzle Cake",
    price: 3100,
    description: "Soft lemon cake soaked in tangy syrup, perfect for Nigerian tea time.",
    image: "assets/Lemon Drizzle Cake.jpg"
  },
  {
    id: 54,
    name: "Coconut Tart",
    price: 2200,
    description: "Mini tart shells filled with coconut custard and baked till golden.",
    image: "/assets/Coconut Tart.jpg"
  },
  {
    id: 55,
    name: "Peanut Butter Cookies",
    price: 1900,
    description: "Soft, nutty cookies baked with creamy Nigerian peanut butter.",
    image: "/assets/Peanut Butter Cookies.jpg"
  },
])
