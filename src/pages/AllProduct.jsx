import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import ProductCard from "../components/ProductCard";

const AllProduct = () => {
  const { products, searchQuery } = useContext(AppContext);

  const [filterProduct, setFilterProduct] = useState([]);

  useEffect(() => {
    if (searchQuery.length > 0) {
      setFilterProduct(
        products.filter((product) =>(
          product.name.toLowerCase().includes(searchQuery.toLowerCase()))
        )
      );
    } else {
      setFilterProduct(products);
    }
  }, [products, searchQuery]);

  return (
    <div className="mt-10 flex flex-col">
      <div className="flex flex-col items-end w-max">
        <h1 className="text-2xl font-medium uppercase">All Products</h1>
        <div className="w-16 h-0.5 bg-primary rounded-full"></div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 md:gap-6 mt-6">
        {filterProduct.filter((product) => product.inStock).map((prod, index) => (
          <ProductCard key={index} product={prod}/>
        ))}
      </div>
    </div>
  );
};

export default AllProduct;

