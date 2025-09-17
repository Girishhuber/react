

import { useState } from 'react'
import './App.css'

function App() {
  const [count,setcount] = useState(0);
  const [times,settimes] = useState(0);

  //no dependencies
  // useEffect(()=>{
  //   console.log("I am not dependencies useeffect");
  // })

  //empty dependencies array
  // useEffect(()=>{
  //   console.log("I am empty dependency use effect");
  // },[])

  //state dependency array
  // useEffect(()=>{
  //   console.log("I am empty dependency use effect");
  // },[times])

  //Clean-up
  // useEffect(()=>{
  //   console.log("Mounted");
  //   return ()=> console.log("Unmounted");
  // },[])

  //Re-render cleanup  
  // useEffect(()=>{
  //   console.log("Mounted");
  //   return ()=> console.log("Cleanup re-render")
  // })

  //  

  return (
    <>
      <h3>Count: {count}</h3>
      <h3>Times: {times} </h3>
      <button onClick={()=>{setcount((value)=>value-1)}}>-</button>
      <button onClick={()=>{setcount((value)=>value+1)}}>+</button>
      <button onClick={()=>{settimes((value)=>value+1)}}>T</button>
    </>
  )
}

export default App
