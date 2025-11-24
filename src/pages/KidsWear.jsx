import React, { useState } from "react";
import { FaShoppingCart, FaHeart } from "react-icons/fa";
import { FiShoppingBag } from "react-icons/fi";

const KidsWear = ({ handleOrderPopup }) => {
  const [selectedCategory, setSelectedCategory] = useState("All Items");
  // Sample kids wear products data
  const kidsProducts = [
    {
      id: 1,
      name: "Colorful Kids T-Shirt",
      price: 19.99,
      image: "https://yumi.pk/cdn/shop/files/White.jpg?v=1745528709&width=900",
      age: "2-4 years",
      colors: ["Blue", "Pink", "Green"],
      subcategory: "T-Shirts",
    },
    {
      id: 2,
      name: "Adventure Kids Jeans",
      price: 29.99,
      image:
        "https://images.unsplash.com/photo-1589736999531-5cc45fb01f50?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      age: "5-7 years",
      colors: ["Blue", "Black"],
      subcategory: "Jeans",
    },
    {
      id: 3,
      name: "Princess Dress",
      price: 39.99,
      image:
        "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=400&fit=crop&crop=center",
      age: "3-6 years",
      colors: ["Pink", "Purple", "Blue"],
      subcategory: "Dresses",
    },
    {
      id: 4,
      name: "Superhero Hoodie",
      price: 34.99,
      image:
        "https://images.unsplash.com/photo-1667395889003-a7715c7858a2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      age: "4-8 years",
      colors: ["Red", "Blue", "Black"],
      subcategory: "Hoodies",
    },
    {
      id: 5,
      name: "School Uniform Set",
      price: 49.99,
      image:
        "https://plus.unsplash.com/premium_photo-1750895096949-d67ce0846bbf?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      age: "6-10 years",
      colors: ["White", "Navy"],
      subcategory: "Uniforms",
    },
    {
      id: 6,
      name: "Playtime Shorts",
      price: 24.99,
      image:
        "https://plus.unsplash.com/premium_photo-1663076114560-3a8b98c43322?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      age: "2-5 years",
      colors: ["Yellow", "Green", "Orange"],
      subcategory: "Shorts",
    },
  ];

  // Filter products based on selected category
  const filteredProducts =
    selectedCategory === "All Items"
      ? kidsProducts
      : kidsProducts.filter(
          (product) => product.subcategory === selectedCategory
        );

  // Get unique subcategories for filter buttons
  const subcategories = [
    "All Items",
    ...new Set(kidsProducts.map((product) => product.subcategory)),
  ];

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <div className="text-center mb-12" data-aos="fade-up">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-black/70 mb-4">
            Kids Wear Collection
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Comfortable, stylish, and fun clothing for your little ones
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
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="bg-pink-100 text-pink-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                    Kids Wear
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {product.age}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                  {product.name}
                </h3>
                <div className="mb-3">
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                    Available Colors:
                  </p>
                  <div className="flex gap-2">
                    {product.colors.map((color, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs rounded-full"
                      >
                        {color}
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

        {/* Special Offer Section */}
        <div
          className="mt-16 bg-gradient-to-r from-pink-100 to-purple-100 dark:from-pink-900 dark:to-purple-900 rounded-2xl p-8 text-center"
          data-aos="fade-up"
        >
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
            Special Kids Collection
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
            Get 20% off on all kids wear items this month!
          </p>
          <button
            onClick={handleOrderPopup}
            className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-3 rounded-full text-lg font-semibold hover:shadow-lg transition-all duration-200 cursor-pointer"
          >
            Shop Now & Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default KidsWear;
