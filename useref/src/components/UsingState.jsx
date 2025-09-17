import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'

const UsingState = () => {
    let[number,setnumber] = useState(0);
    useEffect(()=>{
        console.log("Usestate Componennt")
    })
  return (
    <div>
      <button onClick={()=>setnumber(number+1)}>
        UseState <span>{number}</span>
      </button>
      
    </div>
  )
}

export default UsingState
