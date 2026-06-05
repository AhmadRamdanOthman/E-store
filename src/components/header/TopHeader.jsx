import React from 'react'
import { Link } from 'react-router-dom'
import "./topHeader.scss"
import logo from "../../img/logo.png"
import { FaRegHeart } from "react-icons/fa";
import { TiShoppingCart } from "react-icons/ti";
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import SearchBox from './SearchBox';



function TopHeader() {
  const {cartItems} = useContext(CartContext)

  return (
    <div className='top_header'>
      <div className='container'>

        <Link to='/'><img  src={logo} alt=""className='logo'/></Link>
        <SearchBox/>
        <div className="header_icon">
          <div className="icon">
            <FaRegHeart />
            <span className="count">0</span>
          </div>
          <div className="icon">
            <Link to="/cart">
              <TiShoppingCart />
            </Link>
            
            <span className="count">{cartItems.length}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TopHeader
