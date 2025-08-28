import React, { useContext } from "react";
import { categories } from "../assets/assets";
import { AppContext } from "../context/AppContext";

const Categories = () => {
  const { navigate } = useContext(AppContext);
  return (
    <div className="mt-10 mb-10">
      <p className="text-exl md:text-3xl font-medium">Categories</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 mt-6 gap-3">
        {categories.map((categorie, index) => {
          return (
            <div
              key={index}
              className="group cursor-pointer py-5 px-3 gap-2 rounded-lg flex flex-col justify-center items-center"
              style={{ backgroundColor: categorie.bgColor }}
              onClick={() =>
                navigate(`products/${categorie.path.toLowerCase()}`)
              }
            >
              <img
                src={categorie.image}
                alt={categorie.text}
                className="group-hover:scale-128 transition max-w-22"
              />
              <p className="text-sm font-medium">{categorie.text}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Categories;
