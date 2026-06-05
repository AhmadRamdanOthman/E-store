import React from "react";
import TopHeader from "./components/header/TopHeader";
import BtmHeader from "./components/header/BtmHeader";
import Home from "./pages/Home/Home";
import ProductsDetails from "./pages/productDetails/ProductDetails";
import Cart from "./pages/cart/Cart";
import { Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import ScrollToTop from "./components/ScrollToTop";
import { AnimatePresence } from "framer-motion";
import CategoryPage from "./pages/categoryPage/CategoryPage";
import SearchResults from "./pages/SearchResults";

function App() {
  return (
    <div>
      <header>
        <TopHeader />
        <BtmHeader />
      </header>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#e9e9e9",
            padding: "14px",
            borderRadius: "5px",
          },
        }}
      />
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<SearchResults/>} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/products/:id" element={<ProductsDetails />} />
          <Route path="/category/:category" element={<CategoryPage/>} />
        </Routes>
      </AnimatePresence>
    </div>
  );
}

export default App;
