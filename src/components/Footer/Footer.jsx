import React from "react";
import { FiShoppingBag } from "react-icons/fi";
import { FaMapLocation } from "react-icons/fa6";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaLocationArrow,
  FaMobileAlt,
} from "react-icons/fa";

import { IoCall } from "react-icons/io5";

const FooterLinks = [
  {
    title: "home",
    link: "/#",
  },
  {
    title: "About",
    link: "/#about",
  },
  {
    title: "Contact",
    link: "/#contact",
  },
  {
    title: "blog",
    link: "/#blog",
  },
];
const Footer = () => {
  return (
    <div className="text-white bg-[#212529]">
      <div className="container">
        <div data-aos="zoom-in" className="grid md:grid-cols-3 pb-44 pt-5">
          <div className="py-8 px-4">
            <h1 className="sm:text-3xl text-xl font-bold sm:text-left text-justify mb-3 flex items-center gap-1">
              <FiShoppingBag size="30" />
              BazaarPK
            </h1>
            <p>
              BazaarPK brings you curated products at fair prices with fast
              delivery across Pakistan. Safe payments and easy returns.
            </p>
          </div>
          <div>
            <div className="py-8 px-4">
              <h1 className="sm-text-xl text-xl font-bold sm:text-left text-justify mb-3 ">
                Important Links
              </h1>
              <ul className="flex flex-col gap-3">
                {FooterLinks.map((link) => (
                  <li
                    className="cursor-pointer hover:text-[#6263eb] hover:translate-x-1 duration-300 text-gray-200"
                    key={link.title}
                  >
                    {link.title}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div>
            <div className="py-8 px-4 ">
              <h1 className="sm-text-xl text-xl font-bold sm:text-left text-justify mb-3 ">
                Links
              </h1>
              <ul className="flex flex-col gap-3">
                {FooterLinks.map((link) => (
                  <li
                    className="cursor-pointer hover:text-[#6263eb] hover:translate-x-1 duration-300 text-gray-200"
                    key={link.title}
                  >
                    {link.title}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-3 mt-6 ml-4">
              <a href="#">
                <FaInstagram className="text-2xl" />
              </a>
              <a href="#">
                <FaLinkedin className="text-2xl" />
              </a>
              <a href="#">
                <FaFacebook className="text-2xl" />
              </a>
            </div>
            <div className="mt-6 ml-4">
              <div className="flex items-center gap-3">
                <FaMapLocation />
                <p>Khanpur, Pakistan</p>
              </div>
              <div className="flex items-center gap-3 mt-3">
                <IoCall />
                <p>+92-3486648512</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
