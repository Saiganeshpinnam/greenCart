import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { useParams } from "react-router-dom";
import { categories } from "../assets/assets";
import ProductCard from "../components/ProductCard";

const ProductCategory = () => {
  const { products } = useContext(AppContext); 
  const { category } = useParams();

  const searchCategory = categories.find(
    (item) => item.path.toLowerCase() === category
  );

  const filterCategory = products.filter(
    (product) => product.category.toLowerCase() === category
  );

  return (
    <div className="mt-16">
      {searchCategory && (
        <div className="flex flex-col items-end w-max">
          <h1 className="text-2xl font-medium uppercase">
            {searchCategory.text.toUpperCase()}
          </h1>
          <div className="w-16 h-0.5 bg-primary rounded-full"></div>
        </div>
      )}
      {filterCategory.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap:3 md:gap-6 mt-7">
          {filterCategory.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
          <div className="flex items-center justify-center h-[60vh]">
            <h1 className="text-3xl font-medium text-primary">No Products Found In This Categories. </h1>
        </div>
      )}
    </div>
  );
};

export default ProductCategory;
