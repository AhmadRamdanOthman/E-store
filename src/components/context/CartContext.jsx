import React, {createContext,useEffect,useState}from 'react'

export const CartContext = createContext();

function CartProvider({children}) {

    const [cartItems, setCartItems] = useState(()=>{
        const savedCard = localStorage.getItem("cartItems")
        return savedCard ? JSON.parse(savedCard) : [];
    });
    const increaseQuantity = (id)=>{
        setCartItems(previousItems => previousItems.map((item)=>
            item.id === id ? {...item, quantity:item.quantity + 1} : item
        ))
    }
    const decreaseQuantity = (id)=>{
        setCartItems(previousItems => previousItems.map((item)=>
            item.id === id && item.quantity > 1 ? {...item,quantity:item.quantity - 1} : item
        ))
    }
    const removeFromCart = (id)=> {
        setCartItems(previousItems => previousItems.filter((item)=>
            item.id !== id
        ))
    }
    const addToCart =(item)=>{
        setCartItems((previousItems)=>([...previousItems,{...item, quantity:1}]))
    }

    useEffect(()=>{
        localStorage.setItem("cartItems",JSON.stringify(cartItems))
    },[cartItems])
     
  return (

    <CartContext.Provider value={{cartItems,addToCart,increaseQuantity,decreaseQuantity,removeFromCart}}>
        {children}
    </CartContext.Provider>
  )
}

export default CartProvider
