import React, { useContext } from 'react'
import { CartContext } from '../../components/context/CartContext'
import { FaTrashCan } from "react-icons/fa6";
import './cart.scss'
function Cart() {
     const {cartItems,increaseQuantity,decreaseQuantity,removeFromCart} =  useContext(CartContext)
     const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0)
     console.log(cartItems);
     
  return (
    <div className='checkout'>
      <div className="order-summary">
        <h1>Order Summary</h1>
        <div className="items">
          {cartItems.length === 0 ?(
            <p> Your cart is empty.</p> 
            ):(
                cartItems.map((item, index)=>{
                   return (
                   <div key={index} className="item-cart">
                        <div className="image-name">
                            <div className="img-item">
                                <img width={"100px"} src={item.images[0]} alt="" />
                            </div>
                            <div className="content">
                                <div className="data">
                                    <h4>{item.title}</h4>
                                    <p className="price-item">${item.price}</p>
                                </div>
                                <div className="quantity-control">
                                    <button onClick={()=>decreaseQuantity(item.id)}>-</button>
                                    <span className='quantity'>{item.quantity}</span>
                                    <button onClick={()=>increaseQuantity(item.id)}>+</button>
                               </div>
                            </div>  
                        </div>
                        <div className="delete-item"
                        onClick={()=>removeFromCart(item.id)}><FaTrashCan/></div>
                    </div>)
                })
            )}
        </div>
        <div className="bottom-summary">
            <div className="shop-table">
                <div className="total-checkout">
                    <p>Total:</p>
                    <span>$ {total.toFixed(2)}</span>
                </div>
                <div className="bottom-div">
                    <button type='submit'>Place Order</button>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Cart


