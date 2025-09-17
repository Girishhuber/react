import React, { useContext } from 'react'
import { cartcontext } from '../App'



const Products = ({product}) => {

  const {cart,setcart} = useContext((cartcontext))

  const addCart = ()=>{
    setcart([...cart,product])
  };
  const removeCart = () =>{
    setcart(cart.filter((c)=>c.id !== product.id))
  };
  return (
    
    <div className='product'>
        <div className="img">
            <img src={product.image} alt={product.name} />
        </div>
        <div className="details">
            <h3>{product.name}</h3>
        <p>Price $:<span>{product.price}</span></p>
        {cart.includes(product)?
        (<button onClick={removeCart} className='rfc'> Remove </button>):
        (<button onClick={addCart} className='atc'> Add to Cart</button>)}
        
        </div>
        
    </div>
   
  )
}

export default Products
