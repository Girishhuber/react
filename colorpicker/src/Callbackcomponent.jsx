import React from 'react'
import { useState } from 'react'

const Callbackcomponent = ({getcolor}) => {
    const [activeColor,setActiveColor] = useState(null)
    const handleChange = (e)=>{
        const {value} = e.target;
        setActiveColor(value);
        getcolor(value);
    }
  return (
    <div className='color-box'>
      <input type="color" value={activeColor} onChange={handleChange}/>
      <div>{activeColor}</div>
    </div>
  )
}

export default Callbackcomponent
