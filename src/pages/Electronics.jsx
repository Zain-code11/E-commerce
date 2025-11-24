import React, { useState } from "react";
import {
  FaShoppingCart,
  FaHeart,
  FaStar,
  FaBatteryFull,
  FaWifi,
} from "react-icons/fa";
import {
  FiShoppingBag,
  FiSmartphone,
  FiHeadphones,
  FiMonitor,
} from "react-icons/fi";

const Electronics = ({ handleOrderPopup }) => {
  const [selectedCategory, setSelectedCategory] = useState("All Products");
  // Sample electronics products data
  const electronicsProducts = [
    {
      id: 1,
      name: "Wireless Bluetooth Headphones",
      price: 199.99,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop&crop=center",
      category: "Audio",
      rating: 4.8,
      features: ["Noise Cancelling", "30hr Battery", "Wireless"],
      icon: <FiHeadphones size={40} className="text-blue-500" />,
      subcategory: "Headphones",
    },
    {
      id: 2,
      name: "Smartphone Pro Max",
      price: 999.99,
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop&crop=center",
      category: "Mobile",
      rating: 4.9,
      features: ["5G Ready", "128GB Storage", "Triple Camera"],
      icon: <FiSmartphone size={40} className="text-green-500" />,
      subcategory: "Smartphones",
    },
    {
      id: 3,
      name: "Gaming Monitor 4K",
      price: 599.99,
      image:
        "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=400&fit=crop&crop=center",
      category: "Display",
      rating: 4.7,
      features: ["144Hz Refresh", "HDR Support", "G-Sync"],
      icon: <FiMonitor size={40} className="text-purple-500" />,
      subcategory: "Monitors",
    },
    {
      id: 4,
      name: "Smart Fitness Watch",
      price: 299.99,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop&crop=center",
      category: "Wearable",
      rating: 4.6,
      features: ["Heart Rate", "GPS", "Water Resistant"],
      icon: <FaBatteryFull size={40} className="text-red-500" />,
      subcategory: "Smart Watches",
    },
    {
      id: 5,
      name: "Wireless Charging Pad",
      price: 49.99,
      image:
        "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=400&fit=crop&crop=center",
      category: "Accessories",
      rating: 4.5,
      features: ["Fast Charge", "Multi-Device", "LED Indicator"],
      icon: <FaWifi size={40} className="text-yellow-500" />,
      subcategory: "Chargers",
    },
    {
      id: 6,
      name: "Bluetooth Speaker",
      price: 79.99,
      image:
        "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop&crop=center",
      category: "Audio",
      rating: 4.4,
      features: ["360° Sound", "Waterproof", "12hr Battery"],
      icon: <FiHeadphones size={40} className="text-indigo-500" />,
      subcategory: "Speakers",
    },
  ];

  // Filter products based on selected category
  const filteredProducts =
    selectedCategory === "All Products"
      ? electronicsProducts
      : electronicsProducts.filter(
          (product) => product.subcategory === selectedCategory
        );

  // Get unique subcategories for filter buttons
  const subcategories = [
    "All Products",
    ...new Set(electronicsProducts.map((product) => product.subcategory)),
  ];

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <div className="text-center mb-12" data-aos="fade-up">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-black/70 mb-4">
            Electronics & Gadgets
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Latest technology and innovative electronic devices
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
                <div className="absolute top-4 left-4 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                  Latest
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                    {product.category}
                  </span>
                  <div className="flex items-center">
                    <FaStar className="text-yellow-400 text-sm" />
                    <span className="ml-1 text-sm text-gray-600 dark:text-gray-300">
                      {product.rating}
                    </span>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3">
                  {product.name}
                </h3>
                <div className="mb-4">
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                    Key Features:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.features.map((feature, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs rounded-full"
                      >
                        {feature}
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

        {/* Tech News Section */}
        <div
          className="mt-16 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900 dark:to-purple-900 rounded-2xl p-8"
          data-aos="fade-up"
        >
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
              Stay Updated with Latest Tech
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
              Get the latest news and updates about new electronic products
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={handleOrderPopup}
                className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-8 py-3 rounded-full text-lg font-semibold hover:shadow-lg transition-all duration-200"
              >
                Shop Latest Tech
              </button>
              <button className="bg-white dark:bg-gray-800 text-gray-800 dark:text-white px-8 py-3 rounded-full text-lg font-semibold hover:shadow-lg transition-all duration-200 border border-gray-300 dark:border-gray-600">
                Read Tech Blog
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Electronics;
