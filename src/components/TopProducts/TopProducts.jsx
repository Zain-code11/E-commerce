import React from "react";
import Img1 from "../../assets/shirt/shirt.png";
import Img2 from "../../assets/shirt/shirt2.png";
import Img3 from "../../assets/shirt/shirt3.png";
import { FaStar } from "react-icons/fa";

const ProductData = [
  {
    id: 1,
    Img: Img1,
    title: "Casual Wear",
    description:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quasi labore fuga aliquam error vero adipisci.",
  },
  {
    id: 2,
    Img: Img2,
    title: "Printed Shirts",
    description:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quasi labore fuga aliquam error vero adipisci.",
  },
  {
    id: 3,
    Img: Img3,
    title: "Women Shirt",
    description:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quasi labore fuga aliquam error vero adipisci.",
  },
];

const TopProducts = ({ handleOrderPopup }) => {
  return (
    <div className="container">
      <div className="text-center my-24">
        <p
          data-aos="fade-up"
          className="text-sm bg-[#6263eb] text-white px-2 py-1 rounded-md inline-block"
        >
          Top Rated Products For You
        </p>
        <h1 data-aos="fade-up" className="text-3xl font-bold mt-2 text-gray-900">
          Best Products
        </h1>
        <p data-aos="fade-up" className="text-xs text-gray-600 mt-1 max-w-2xl mx-auto">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut
          accusantium facilis voluptatum repellendus dolores quidem dicta
          debitis corrupti. Adipisci illo a, corrupti id reprehenderit aliquam
          hic ex, eveniet fuga facilis laboriosam assumenda!
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 md:gap-5 place-items-center mt-10">
          {ProductData.map((data) => (
            <div
              key={data.id}
              data-aos="zoom-in"
              className=" rounded-2xl bg-white text-gray-700 hover:bg-black/80 hover:text-white relative shadow-xl duration-300 group max-w-[300px] p-4 text-center"
            >
              {/* ⭐ Image */}
              <div className="relative">
                <img
                  src={data.Img}
                  alt={data.title}
                  className="max-w-[160px] block mx-auto -mt-16 group-hover:scale-105 duration-300 drop-shadow-md"
                />
              </div>

              {/* ⭐ Stars */}
              <div className="w-full flex items-center justify-center gap-1 mb-2">
                <FaStar className="text-yellow-500" />
                <FaStar className="text-yellow-500" />
                <FaStar className="text-yellow-500" />
                <FaStar className="text-yellow-500" />
              </div>

              {/* ⭐ Text */}
              <h1 className="text-xl font-bold text-gray-900 group-hover:text-white">{data.title}</h1>
              <p className="text-gray-600 group-hover:text-white duration-300 text-sm line-clamp-2">
                {data.description}
              </p>

              {/* ⭐ Button */}
              <button
                className="bg-[#6263eb] hover:scale-105 duration-300 text-white py-1.5 px-5 rounded-full mt-6 group-hover:bg-white group-hover:text-[#6263eb]"
                onClick={handleOrderPopup}
              >
                Order Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TopProducts;
