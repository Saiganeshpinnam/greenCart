import React, { useContext } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import { Route, Routes } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import Footer from "./components/Footer";
import Login from "./components/Login";
import { AppContext } from "./context/AppContext";

import AllProduct from "./pages/AllProduct";
import ProductCategory from "./pages/ProductCategory";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import AddAdress from "./pages/AddAdress";
import MyOrders from "./pages/MyOrders";

function App() {

  const {showUserLogin} = useContext(AppContext)

  return (
    <div>
      <Navbar />
      {showUserLogin ? <Login /> : null}
      <ToastContainer />
      <div className="px-6 md:px-16 lg:px-24 xl:px-18">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element = {<AllProduct />} />
          <Route path="/products/:category" element = {<ProductCategory/>} />
          <Route path="/products/:category/:id" element = {<ProductDetails/>} />
          <Route path="/cart" element = {<Cart/>} />
          <Route path="/add-address" element = {<AddAdress/>} />
          <Route path="/my-orders" element = {<MyOrders/>} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
