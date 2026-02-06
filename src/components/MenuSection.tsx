import { useState } from "react";

const menuData = {
  Starters: [
    {
      name: "Pizza",
      price: "$18",
      desc: "Freshly baked pizza with hand-stretched crust, rich tomato sauce, melted mozzarella cheese, and classic Italian herbs",
      img: "https://media-cdn.tripadvisor.com/media/photo-s/1b/3d/36/a0/fresh-hand-stretched.jpg",
    },
    {
      name: "Avocado Bruschetta",
      price: "$16",
      desc: "Crispy baguette topped with avocado, cherry tomatoes, and balsamic glaze",
      img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141",
    },
    {
      name: "Crispy samosa",
      price: "$14",
      desc: "Golden fried rolls stuffed with fresh vegetables and spices",
      img: "https://images.unsplash.com/photo-1601050690597-df0568f70950",
    },
  ],

  "Main Courses": [
    {
      name: "Paneer Tikka",
      price: "$20",
      desc: "Char-grilled cottage cheese with aromatic Indian spices",
      img: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46",
    },
    {
      name: "Vegetable Lasagna",
      price: "$22",
      desc: "Layers of pasta with roasted vegetables and creamy cheese sauce",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIJnlk_nX2yr19A5OYUJaohq5TrkvWFhYpuw&s",
    },
    {
      name: "Thai Green Curry",
      price: "$21",
      desc: "Vegetables simmered in coconut milk with Thai herbs",
      img: "https://munchingwithmariyah.com/wp-content/uploads/2025/03/IMG_4915.jpg",
    },
  ],

  Desserts: [
    {
      name: "Chocolate Lava Cake",
      price: "$14",
      desc: "Warm chocolate cake with a molten center",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkD7OSbyvoEzYoqjoEAjzRxlV0QUXQ7E2M9g&s",
    },
    {
      name: "Classic Tiramisu",
      price: "$15",
      desc: "Coffee-soaked sponge layered with mascarpone cream",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgDE9n33wuB5wBGx4KXdFLqF0TgohtxceHHA&s",
    },
    {
      name: "Fruit Custard",
      price: "$12",
      desc: "Seasonal fruits mixed with smooth vanilla custard",
      img: "https://images.unsplash.com/photo-1565958011703-44f9829ba187",
    },
  ],

  Beverage: [
    {
      name: "Fresh Mint Mojito",
      price: "$10",
      desc: "Refreshing blend of mint, lime, sugar, and soda",
      img: "https://www.simplyrecipes.com/thmb/i-isg1NjF2vuJi3f90HBsZZZWd0=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/__opt__aboutcom__coeus__resources__content_migration__simply_recipes__uploads__2017__06__mojito-vertical-a-1800-51e66b7f72bc49e2a82c5d2ef48b8825.jpg",
    },
    {
      name: "Iced Lemon Tea",
      price: "$9",
      desc: "Chilled black tea with lemon and light sweetness",
      img: "https://images.unsplash.com/photo-1497534446932-c925b458314e",
    },
    {
      name: "Strawberry Smoothie",
      price: "$11",
      desc: "Fresh strawberries blended with yogurt and honey",
      img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699",
    },
  ],
};

export default function Menu() {
  const [active, setActive] = useState("Starters");

  return (
    <section
  id="menu"
  className="max-w-6xl mx-auto px-4 py-16"
>
      <h2 className="text-4xl font-bold text-center mb-3">
        Our <span className="text-primary">Menu</span>
      </h2>

      <p className="text-center text-gray-600 max-w-3xl mx-auto mb-10">
        Explore our delightful vegetarian creations made with fresh, seasonal
        ingredients and global flavors.
      </p>

      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {[
          { label: "🥗 Starters", key: "Starters" },
          { label: "🍽️ Main Courses", key: "Main Courses" },
          { label: "🍰 Desserts", key: "Desserts" },
          { label: "🍷 Beverage", key: "Beverage" },
        ].map((cat) => (
          <button
            key={cat.key}
            onClick={() => setActive(cat.key)}
            className={`px-5 py-2 rounded-full border text-sm font-medium transition
              ${
                active === cat.key
                  ? "bg-green-600 text-white border-green-600"
                  : "bg-black text-gray-700 hover:bg-gray-100"
              }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Menu Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {menuData[active].map((item, index) => (
          <div
            key={index}
            className="bg-black rounded-xl shadow hover:shadow-lg transition overflow-hidden"
          >
            {/* Image */}
            <img
              src={item.img}
              alt={item.name}
              className="w-full h-44 object-cover"
            />

            {/* Content */}
            <div className="p-6">
              <div className="flex justify-between items-center mb-2">
                <h4 className="text-lg font-semibold text-white">
                  {item.name}
                </h4>
                <span className="font-bold text-orange-600">
                  {item.price}
                </span>
              </div>
              <p className="text-sm text-gray-600">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
