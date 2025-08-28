import React from "react";
import { assets, features } from "../assets/assets";

const BottomBanner = () => {
  return (
    <div className="relative mt-20 mb-30">
      <img
        src={assets.bottom_banner_image}
        alt="Bottom Banner"
        className="w-full hidden md:block"
      />
      <img
        src={assets.bottom_banner_image_sm}
        alt="Bottom Banner"
        className="w-full md:hidden"
      />

      <div className="absolute inset-0 flex flex-col items-center md:items-end md:justify-center pt-16 md:pt-0 md:pr-24">
        <div>
          <h1 className="text-2xl md:text-3xl font-semibold text-primary mb-6">
            Why We Are the Best?
          </h1>
          {features.map((product, index) => (
            <div key={index} className="flex items-center gap-4 mt-2">
              <img
                src={product.icon}
                alt={product.title}
                className="md:w-15 w-9"
              />
              <div>
              <h2 className="text-800 md:text-xl font-semibold">
                {product.title}
              </h2>
                <p className="text-gray-500 text-lg md:text-sm">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BottomBanner;
