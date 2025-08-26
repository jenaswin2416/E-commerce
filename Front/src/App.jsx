import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Login from "./login/login";
import Homepage from "./Homepage/homepage";
import Register from "./Register/register";
import Landingpage from "./Landingpage/landingpage";
import Category from "./Category/category";
import Electronics from "./Electronics/electronics";
import Fashion from "./Fashion/fashion";
import HomeLiving from "./HomeLiving/homeliving";
import Books from "./Books/books";
import Beauty from "./Beauty/beauty";
import Sports from "./Sports/sports";
import ProductPage from "./productpage/productpage";
import AdminLogin from "./admin/adlogin";
import Profile from "./profile/profile";
import AdminHomePage from "./admin/adhomepage";
import AddProduct from "./admin/addprod";
import Products from "./admin/product";
import ProductDetail from "./productdetail/productdetail";
import Cart from "./cart/cart";
import OrderHistory from "./history/orderhistory";
import Checkout from "./checkout/checkout";
import Wishlist from "./wishlist/wishlist";
import OrdersList from "./admin/orderlist";
import Productupdate from "./admin/productupdate"
function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Homepage />} />
        <Route path="/signup" element={<Register />} />
        <Route path="/" element={<Landingpage />} />
        <Route path="/category" element={<Category />} />
        <Route path="/electronics" element={<Electronics />} />
        <Route path="/fashion" element={<Fashion />} />
        <Route path="/homeliving" element={<HomeLiving />} />
        <Route path="/books" element={<Books />} />
        <Route path="/beauty" element={<Beauty />} />
        <Route path="/sports" element={<Sports />} />
        <Route path="/products" element={<ProductPage />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/adhome" element={<AdminHomePage />} />
        <Route path="/admin" element={<AdminHomePage />} />
         <Route path="/admin" element={<AdminHomePage />} />
        <Route path="/admin/add-product" element={<AddProduct />} />
        <Route path="/adprod" element={<Products />} />
        <Route path="/productdetail/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/orders" element={<OrderHistory />} />
        <Route path="/checkout" element={< Checkout/>} />
        <Route path="/wishlist" element={< Wishlist/>} />
        <Route path="/adorder" element={< OrdersList/>} />
        <Route path="/productupdate/:productId" element={< Productupdate/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;