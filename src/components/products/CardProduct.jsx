import { FaStar,FaShare } from "react-icons/fa6";
import { FaStarHalfAlt, FaRegHeart,FaCheck } from "react-icons/fa";
import { TiShoppingCart } from "react-icons/ti";
import { Link,useNavigate } from "react-router-dom";
import "./products.scss";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import toast  from 'react-hot-toast';



function CardProduct({data}) {
  const {cartItems,addToCart} = useContext(CartContext);
  const navigate = useNavigate();
  
  const isInCart = cartItems.some((i)=> i.id === data.id );
  
  function handleAddToCart(){
    addToCart(data);
    toast.success(
      <div className="toast-wrapper">
        <img src={data.images[0]} alt="" className="toast-img"/>
        <div className="toast-content">
          <strong>{data.title}</strong>
          added to Cart
          <button className="btn" onClick={()=> navigate('/cart')}> View Cart</button>
        </div>
      </div>
      ,{duration: 3500}
    )
  }

  return (
    <>
   
      <div className={`card ${isInCart? "in-cart" : " "}`}>
        <span className="status-cart"> <FaCheck />  in cart</span>
        <Link to={`/products/${data.id}`}>
          <div className="img">
           <img src={data.images[0]} alt="" />
          </div>
          <div className="product_name">{data.title}</div>
          <div className="stars">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStarHalfAlt />  
          </div>
          <p>$ {data.price}</p>
        </Link>
        <div className='icons'>
          <span className="btn_add-to-cart" onClick={handleAddToCart}><TiShoppingCart /></span>
          <span><FaShare /></span>
          <span><FaRegHeart /></span>
        </div>
      </div>
    </>
  )
} 

export default CardProduct
