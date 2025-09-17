import React, { useEffect, useState,useContext } from 'react';
import './Cart.css';
import { cartcontext } from '../App'

const Cart = () => {
  const {cart,} = useContext((cartcontext))
  const [total,settotal] = useState(0);
  useEffect(()=>{
    settotal(cart.reduce((acc,curr)=>acc+parseInt(curr.price),0))
  },[cart])
  return (
    <div>
      <h1 className='Cart-heading'>Cart Prodcuts</h1>
      <div className='cart-container'>
        {cart.map((product)=>(
          <div className="cart-product" key={product.id}>
            <div className="img">
              <img src={product.image} alt="Image" />
      
            </div>
            <div className="product-details">
              <h3>{product.name}</h3>
              <p>{product.price}</p>
            </div>
          </div>
        ))
        }
        

       
      </div>
      <h2 className='Cart-amt'>Total Amount $:{total}</h2>
    </div>
    
    
  )
}

export default Cart
