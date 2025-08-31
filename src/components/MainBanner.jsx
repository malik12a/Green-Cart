import React from "react";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";

const MainBanner = () => {
  return (
    <div className="relative text-center py-10">
      <img
        src={assets.main_banner_bg}
        alt="banner"
        className="w-full hidden md:block"
      />
      <img
        src={assets.main_banner_bg_sm}
        alt="banner"
        className="w-full md:hidden"
      />
      <div className="text-zinc-900 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white z-10">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">Freshness You Can Trust!</h1>
        <Link
          to="/products"
          className="group flex items-center justify-center gap-2 px-7 md:px-9 py-3 bg-primary hover:bg-primary-dull transition rounded text-white"
        >
          Shop Now
          <img
            className="hidden sm:inline-block transition-transform group-hover:translate-x-1"
            src={assets.white_arrow_icon}
            alt="arrow"
          />
        </Link>

        <Link
          to="/products"
          className="text-zinc-900 group hidden md:flex items-center gap-2 px-9 py-3 cursor-pointer"
        >
          Explore Deals 
          <img
            className=" transition group-hover:translate-x-1"
            src={assets.black_arrow_icon}
            alt="arrow"
          />
        </Link>
      </div>
    </div>
  );
};

export default MainBanner;
