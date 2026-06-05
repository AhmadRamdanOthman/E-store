import React from "react";
import { IoMdMenu } from "react-icons/io";
import { PiSignInBold } from "react-icons/pi";
import { FaRegCircleXmark } from "react-icons/fa6";
import { FaUserPlus } from "react-icons/fa";
import { IoMdArrowDropdown } from "react-icons/io";
import { HiBars3 } from "react-icons/hi2";
import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import "./btmHeader.scss";
const NavLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Accessories", path: "/accessories" },
  { name: "Blog", path: "/blog" },
  { name: "Contact", path: "/contact" },
];
/* 
 <nav class="nav">
  <span onclick="open_Menu()" class="open_menu"><i class="fa-solid fa-bars"></i></span>
  <div class="category_nav">
      <div onclick="Open_Categ_list()" class="category_btn">
          <i class="fa-solid fa-bars"></i>
          <p>Browse Category</p>
          <i class="fa-solid fa-angle-down"></i>

      </div>


     

  </div>

  <ul class="nav_links">

      <span onclick="open_Menu()" class="close_menu"><i class="fa-regular fa-circle-xmark"></i></span>

      <li class="active"><a href="#">Home</a></li>
      <li><a href="#">About</a></li>
      <li><a href="#">Accesories</a></li>
      <li><a href="#">Blog</a></li>
      <li><a href="#">Contact</a></li>

  </ul>

</nav>
 */
function BtmHeader() {
  const location = useLocation();
  const [categories, setCategories] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [close,setClose] = useState(false);
  useEffect(() => {
    setIsOpen(false);
  }, [location]);
  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data));
  }, []);

  return (
    <div className="btm_header">
      <div className="container">
        <nav>
          <span className="open_menu"onClick={()=>setClose(false)}>
            <HiBars3 />
          </span>
          <div className="category_nav">
            <div className="category_btn" onClick={() => setIsOpen(!isOpen)}>
              <IoMdMenu />
              <span>Browse Category</span>
              <IoMdArrowDropdown />
            </div>
            <div
              className={`category_nav_list ${isOpen ? "active" : "disabled"}`}
            >
              {categories.map((item, index) => {
                return (
                  <Link key={index} to={`category/${item.slug}`}>
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>
          <ul className={`nav_links ${close ? "hidden" : "show"}`}>
            <span className="close_menu" onClick={()=>setClose(true)}>
              <FaRegCircleXmark />
            </span>
            {NavLinks.map((item, index) => {
              return (
                <li
                  key={index}
                  className={location.pathname === item.path ? "active" : ""}
                >
                  <Link to={item.path}>{item.name}</Link>
                </li>
              );
            })}
</ul>
        </nav>
        <div className="sign_reges_icon">
          <Link to="/">
            <PiSignInBold />
          </Link>
          <Link to="/">
            <FaUserPlus />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default BtmHeader;
