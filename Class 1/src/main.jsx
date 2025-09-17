import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Ragfrm from './formSamples/Ragfrm'
// import Ragfrm from './formSamples/Ragfrm'
// import "./Ragfrm.css"
// import UserDetails from './formSamples/UserDetails'
// import Cart from './formSamples/Cart'
//import './index.css'
// import './Qrcode.css'
// import QrCode from './QrCode'
// import Usercard from './Usercard'
// import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <Usercard /> */}
    {/* <QrCode /> */}
    {/* <Cart/> */}
    {/* <UserDetails/> */}
    <Ragfrm/> 
      </StrictMode>
)
