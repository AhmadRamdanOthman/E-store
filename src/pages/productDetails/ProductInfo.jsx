import { FaStar, FaStarHalfAlt,FaSearch ,FaRegHeart} from "react-icons/fa";
import { TiShoppingCart } from "react-icons/ti";
import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from '../../components/context/CartContext';
import toast  from 'react-hot-toast';
function ProductInfo({product}) {
   const {cartItems,addToCart} = useContext(CartContext);
   const navigate = useNavigate();
   const isInCart = cartItems.some((i)=> i.id === product.id );
   function handleAddToCart(){
    addToCart(product);
    toast.success(
      <div className="toast-wrapper">
        <img src={product.images[0]} alt="" className="toast-img"/>
        <div className="toast-content">
          <strong>{product.title}</strong>
          added to Cart
          <button className="btn" onClick={()=> navigate('/cart')}> View Cart</button>
        </div>
      </div>
      ,{duration: 3500}
    )
  }

  return (
    <div className="details_item">
        <h1 className='name'>{product.title}</h1>
        <div className="stars">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStarHalfAlt />
        </div>
        <p className='price'>$ {product.price}</p>
        <h5>
            Availability: <span>{product.availabilityStatus}</span>
        </h5>
        <h5>Brand: <span>{product.brand}</span>
        </h5>
        <p className='desc'>{product.description}</p>
        <h5 className='stock'>
            Hurry Up! Only {product.stock} products left in stock.
        </h5>
        <button className={`btn ${isInCart? "in-cart" : " "}`}
        onClick={handleAddToCart}>
            {isInCart ? "Product In Cart"  : "Add to Cart"}
            <TiShoppingCart />
        </button>
        <div className="icons">
            <span><FaSearch /></span>
            <span><FaRegHeart /></span>
        </div>
    </div>
  )
}

export default ProductInfo
