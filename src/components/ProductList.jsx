import React from 'react'

function ProductList() {
  const items = [
    {
      name: "Classic Black Hoodie",
      description: "Timeless comfort meets everyday style. Made from premium cotton fleece with a relaxed fit — perfect for any occasion.",
      price: "₹1,499",
      image:
        "https://i.pinimg.com/1200x/1d/54/a6/1d54a65d6ab4fae9d588a9a83f40b6b7.jpg",
    },

    {
      name: "Urban Beige Oversized Hoodie",
      description: "A streetwear essential — soft, warm, and effortlessly stylish. Oversized cut for a relaxed, modern vibe.",
      price: "₹1,899",
      image:
        "https://i.pinimg.com/1200x/a5/60/ab/a560abcc648a26dbd17742aa1be89aae.jpg",
    },

    {
      name: "Sunset Orange Hoodie",
      description: "Make a statement with our vibrant orange hoodie. Lightweight, breathable, and built for all-day comfort.",
      price: "₹1,699",
      image:
        "https://i.pinimg.com/736x/5a/cb/23/5acb23077fe434e42fd6450be39a2e5c.jpg",
    },
  ];
  
  return (
<section className="py-16">
    <h2 className="text-3xl font-bold text-center mb-10 text-green-500">
      Featured Items
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {items.map((item, index) => (
        <div
          key={index}
          className="bg-white rounded-lg shadow-md overflow-hidden hover:scale-105 transition-transform duration-300"
        >
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-50 object-cover"
          />
          <div className="p-4">
            <h3 className="text-xl font-bold mb-2">{item.name}</h3>
            <p className="text-gray-600 mb-2">{item.description}</p>
            <p className="text-green-500 font-bold mb-2">{item.price}</p>
            <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition">
              Add to Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  </section>
  );
}

export default ProductList