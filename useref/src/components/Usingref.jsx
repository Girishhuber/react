import React from 'react'
import { useRef } from 'react'
import { useEffect } from 'react'

const Usingref = () => {
    const countref = useRef(0);
    const spanref = useRef(null);
    console.log(countref);
    
    const handleclick = ()=>{
        countref.current++;
        spanref.current.innerText = countref.current;
    }
    useEffect(()=>{
        console.log("useRef");
        
    })
  return (
    <div>
      <button onClick={handleclick}>
        UseRef <span ref={spanref}>0</span>
      </button>
    </div>
  )
}

export default Usingref
