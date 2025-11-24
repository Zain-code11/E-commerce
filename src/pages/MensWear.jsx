import React, { useState } from "react";
import { FaShoppingCart, FaHeart, FaStar } from "react-icons/fa";
import { FiShoppingBag } from "react-icons/fi";

const MensWear = ({ handleOrderPopup }) => {
  const [selectedCategory, setSelectedCategory] = useState("All Items");
  // Sample men's wear products data
  const mensProducts = [
    {
      id: 1,
      name: "Classic Business Suit",
      price: 299.99,
      image:
        "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      category: "Formal",
      rating: 4.8,
      sizes: ["S", "M", "L", "XL"],
      subcategory: "Suits",
    },
    {
      id: 2,
      name: "Casual Denim Jacket",
      price: 89.99,
      image:
        "https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      category: "Casual",
      rating: 4.6,
      sizes: ["M", "L", "XL", "XXL"],
      subcategory: "Jackets",
    },
    {
      id: 3,
      name: "Premium Cotton T-Shirt",
      price: 29.99,
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop&crop=center",
      category: "Casual",
      rating: 4.7,
      sizes: ["S", "M", "L", "XL"],
      subcategory: "T-Shirts",
    },
    {
      id: 4,
      name: "Designer Dress Shirt",
      price: 79.99,
      image:
        "https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      category: "Formal",
      rating: 4.9,
      sizes: ["S", "M", "L", "XL", "XXL"],
      subcategory: "Shirts",
    },
    {
      id: 5,
      name: "Athletic Hoodie",
      price: 59.99,
      image:
        "https://images.unsplash.com/photo-1517942420142-6a296f9ee4b1?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      category: "Sports",
      rating: 4.5,
      sizes: ["S", "M", "L", "XL"],
      subcategory: "Hoodies",
    },
    {
      id: 6,
      name: "Leather Bomber Jacket",
      price: 199.99,
      image:
        "https://plus.unsplash.com/premium_photo-1670623042512-1a5ecebc3f42?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      category: "Casual",
      rating: 4.8,
      sizes: ["M", "L", "XL", "XXL"],
      subcategory: "Jackets",
    },
  ];

  // Filter products based on selected category
  const filteredProducts =
    selectedCategory === "All Items"
      ? mensProducts
      : mensProducts.filter(
          (product) => product.subcategory === selectedCategory
        );

  // Get unique subcategories for filter buttons
  const subcategories = [
    "All Items",
    ...new Set(mensProducts.map((product) => product.subcategory)),
  ];

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <div className="text-center mb-12" data-aos="fade-up">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-black/70 mb-4">
            Men's Wear Collection
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Stylish and comfortable clothing for the modern man
          </p>
        </div>

        {/* Category Filter */}
        <div
          className="flex flex-wrap justify-center gap-4 mb-12"
          data-aos="fade-up"
        >
          {subcategories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full transition-colors cursor-pointer ${
                selectedCategory === category
                  ? "bg-[#4263eb] text-white"
                  : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product, index) => (
            <div
              key={product.id}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="h-64 bg-gray-200 dark:bg-gray-700 flex items-center justify-center relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <button className="absolute top-4 right-4 bg-white dark:bg-gray-800 p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-pointer">
                  <FaHeart className="text-gray-400 hover:text-red-500" />
                </button>
                <div className="absolute top-4 left-4 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                  New
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                    {product.category}
                  </span>
                  <div className="flex items-center">
                    <FaStar className="text-yellow-400 text-sm" />
                    <span className="ml-1 text-sm text-gray-600 dark:text-gray-300">
                      {product.rating}
                    </span>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                  {product.name}
                </h3>
                <div className="mb-3">
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                    Available Sizes:
                  </p>
                  <div className="flex gap-2">
                    {product.sizes.map((size, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs rounded-full hover:bg-[#4263eb] hover:text-white cursor-pointer transition-colors"
                      >
                        {size}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-[#4263eb]">
                    ${product.price}
                  </span>
                  <button
                    onClick={handleOrderPopup}
                    className="bg-gradient-to-r from-[#4263eb] to-[#63e6be] text-white px-4 py-2 rounded-full hover:shadow-lg transition-all duration-200 flex items-center gap-2 cursor-pointer"
                  >
                    <FaShoppingCart />
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Collection */}
        <div
          className="mt-16 bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-blue-900 dark:to-indigo-900 rounded-2xl p-8"
          data-aos="fade-up"
        >
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
              Premium Men's Collection
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
              Discover our curated selection of premium men's clothing
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={handleOrderPopup}
                className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-8 py-3 rounded-full text-lg font-semibold hover:shadow-lg transition-all duration-200"
              >
                Shop Premium
              </button>
              <button className="bg-white dark:bg-gray-800 text-gray-800 dark:text-white px-8 py-3 rounded-full text-lg font-semibold hover:shadow-lg transition-all duration-200 border border-gray-300 dark:border-gray-600">
                View Lookbook
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MensWear;
