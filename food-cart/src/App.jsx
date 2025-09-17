import { useState ,createContext} from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Headernew from './components/Headernew'
import Home from './components/Home'
import Cart from './components/Cart'


export const cartcontext = createContext();

function App() {
  const[cart,setcart] = useState([]);

  return (

    <cartcontext.Provider value={{cart,setcart}}>
      <BrowserRouter>
      <Headernew cart = {cart}/>
      <div className='container'>
        <Routes>
          <Route path="/" element={<Home />}/>
          <Route path='/Cart' element={<Cart />}/>
        </Routes>
      </div>
      </BrowserRouter>

    </cartcontext.Provider>
      
  
  )
}

export default App
