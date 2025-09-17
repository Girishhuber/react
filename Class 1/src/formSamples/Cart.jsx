import { useState } from "react"


const Cart = () => {
    const [cartCount,setcartcount] = useState(0);
  return (
    <>
    <h1>Number of items in the cart: {cartCount}</h1>
    <button onClick={()=>setcartcount(cartCount+1)}>Add to Carts</button>
    </>
  )
}

export default Cart
