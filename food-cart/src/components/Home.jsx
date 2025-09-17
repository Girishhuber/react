import React, { useState } from 'react'
import data from '../assets/products.json'
import Products from './Products';
import './Products.css'

const Home = () => {
  const [products] = useState(data);
  return (
    <div>
      <div className='product-container'>
        {products.map((product)=>(
          <Products key={product.id} product = {product} />
        ))}
      </div>
    </div>
  )
}

export default Home
