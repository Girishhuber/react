
import { useState } from 'react'
import './App.css'
import Callbackcomponent from './Callbackcomponent'

function App() {
 
  const [color,setColor] = useState(null);
  const getcolor = (clr)=>{
    setColor(clr)
  }
  return (
    <>
     <div className="app">
      <div className="box" style={{background:`${color}`}}></div>
     </div>
     <Callbackcomponent getcolor={getcolor}/>
    </>
  )
}

export default App
