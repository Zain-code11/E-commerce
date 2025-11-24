import React, { useState } from "react";
import { Link } from "react-router-dom";
import { IoMdSearch } from "react-icons/io";
import { FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";

import { FaCaretDown } from "react-icons/fa";
import { FiShoppingBag } from "react-icons/fi";
// Removed theme toggle

const Menu = [
  {
    id: 1,
    name: "Home",
    link: "/",
  },
  {
    id: 2,
    name: "Top Rated",
    link: "/top-rated",
  },
  {
    id: 3,
    name: "Kids Wear",
    link: "/kids-wear",
  },
  {
    id: 4,
    name: "Mens Wear",
    link: "/mens-wear",
  },
  {
    id: 5,
    name: "Electronics",
    link: "/electronics",
  },
];

const Dropdownlist = [
  {
    id: 1,
    name: "Trending Products",
    link: "/top-rated",
  },
  {
    id: 2,
    name: "Best Selling",
    link: "/top-rated",
  },
];
const Navbar = ({ handleOrderPopup }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <div className="shadow-md bg-[#2f3b52] text-white duration-200 relative z-40">
      <div className="container mx-auto px-4 flex justify-between items-center py-4">
        <div>
          <Link to="/" className="font-bold text-xl items-center flex gap-1 text-white">
            <FiShoppingBag size={30} className="text-[#4263eb]" />
            BazaarPK
          </Link>
        </div>
        <div className="flex justify-between items-center gap-4">
          <div className="relative group hidden sm:block">
            <input
              type="text"
              placeholder="Search"
              className="w-[200px] sm:w-[200px] group-hover:w-[300px] transition-all duration-300 rounded-lg border border-gray-300 py-1 px-2 text-sm focus:outline-none focus:border-1 focus:border-[#63e6be] bg-white text-gray-800"
            />
            <IoMdSearch className="text-gray-800 group-hover:text-[#63e6be] absolute top-1/2 -translate-y-1/2 right-3" />
          </div>
          <button
            onClick={() => {
              handleOrderPopup();
            }}
            className="bg-gradient-to-t from-[#4263eb] to-[#63e6be] transition-all duration-200 text-white py-1 px-4 rounded-full flex item-center gap-3 group"
          >
            <span className="group-hover:block hidden transition-all duration-300">
              Order
            </span>
            <FaShoppingCart className="text-xl text-white drop-shadow-sm curser-pointer" />
          </button>
          {/* Theme toggle removed to keep site in light mode */}
          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="sm:hidden text-white"
          >
            {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>
      <div data-aos="zoom-in" className="flex justify-center bg-[#2f3b52] py-3">
        <ul className="sm:flex hidden items-center gap-4">
          {Menu.map((data) => (
            <li key={data.id}>
              <Link
                to={data.link}
                className="inline-block px-4 py-2 hover:text-[#63e6be] duration-200 text-white rounded-md"
              >
                {data.name}
              </Link>
            </li>
          ))}

          <li className="relative cursor-pointer">
            <button
              type="button"
              onClick={() => setIsDropdownOpen((v) => !v)}
              className="flex items-center gap-[6px] py-2 text-white hover:text-[#63e6be] rounded-md px-4"
            >
              Trending Products
              <FaCaretDown className={`transition-all duration-200 ${isDropdownOpen ? "rotate-180" : ""}`} />
            </button>
            {isDropdownOpen && (
              <div className="absolute z-[9999] w-[200px] rounded-md bg-white p-2 text-black shadow-md">
                <ul>
                  {Dropdownlist.map((data) => (
                    <li key={data.id}>
                      <Link
                        to={data.link}
                        className="inline-block w-full rounded-md p-2 hover:bg-[#6263eb]/10"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        {data.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </li>
        </ul>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="sm:hidden bg-white border-t border-gray-200">
          <ul className="flex flex-col py-4">
            {Menu.map((data) => (
              <li key={data.id}>
                <Link
                  to={data.link}
                  className="block px-4 py-2 text-gray-800 hover:text-[#4263eb] hover:bg-gray-100"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {data.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/top-rated"
                className="block px-4 py-2 text-gray-800 hover:text-[#4263eb] hover:bg-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                Trending Products
              </Link>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Navbar;
