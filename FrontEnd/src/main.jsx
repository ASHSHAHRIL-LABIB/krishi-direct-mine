import React from "react";
import ReactDom from "react-dom/client";
import {BrowserRouter, Routes, Route} from "react-router-dom";
import App from "./App.jsx";
import Login from "./Login.jsx";
import Register from "./Register.jsx";
import Products from "./Products.jsx";
import AddProducts from "./AddProducts.jsx";
import "./index.css";

ReactDom.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path = "/" element = {<App />} />
        <Route path = "/login" element = {<Login />} />
        <Route path = "/register" element = {<Register />} />
        <Route path="/products" element = {<Products />} />
        <Route path = "/addProducts" element = {<AddProducts />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);