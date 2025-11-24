import React from "react";
import { FaStar, FaShoppingCart } from "react-icons/fa";
import { FiShoppingBag } from "react-icons/fi";

const TopRated = ({ handleOrderPopup }) => {
  // Sample top-rated products data
  const topRatedProducts = [
    {
      id: 1,
      name: "Premium Wireless Headphones",
      price: 299.99,
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop&crop=center",
      category: "Electronics",
    },
    {
      id: 2,
      name: "Designer Men's Jacket",
      price: 199.99,
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      category: "Men's Wear",
    },
    {
      id: 3,
      name: "Kids Adventure Backpack",
      price: 49.99,
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop&crop=center",
      category: "Kids Wear",
    },
    {
      id: 4,
      name: "Smart Fitness Watch",
      price: 249.99,
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop&crop=center",
      category: "Electronics",
    },
    {
      id: 5,
      name: "Elegant Women's Dress",
      price: 129.99,
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=400&fit=crop&crop=center",
      category: "Women's Wear",
    },
    {
      id: 6,
      name: "Kids Learning Tablet",
      price: 89.99,
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1714859100446-ed641aeea95c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      category: "Kids Wear",
    },
  ];

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <div className="text-center mb-12" data-aos="fade-up">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-black/70 mb-4">
            Top Rated Products
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Discover our highest-rated products loved by customers worldwide
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {topRatedProducts.map((product, index) => (
            <div
              key={product.id}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="h-64 bg-gray-200 dark:bg-gray-700 flex items-center justify-center overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center mb-2">
                  <span className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                    {product.category}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                  {product.name}
                </h3>
                <div className="flex items-center mb-3">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400" />
                  ))}
                  <span className="ml-2 text-sm text-gray-600 dark:text-gray-300">
                    ({product.rating}.0)
                  </span>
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

        {/* Call to Action */}
        <div className="text-center mt-16" data-aos="fade-up">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-black/70 mb-4">
            Can't find what you're looking for?
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
            Explore our full collection of premium products
          </p>
          <button
            onClick={handleOrderPopup}
            className="bg-gradient-to-r from-[#4263eb] to-[#63e6be] text-white px-8 py-3 rounded-full text-lg font-semibold hover:shadow-lg transition-all duration-200 cursor-pointer"
          >
            Browse All Products
          </button>
        </div>
      </div>
    </div>
  );
};

export default TopRated;
