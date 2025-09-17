 import React, { useRef, useState } from 'react'
 
 const ToastContainer = () => {
    const [toasts,settoasts] = useState([])
    const timeref = useRef({})

    const showtoast = (message,type)=>{
        const id = new Date().getTime();
        const newtoasts = [...toasts,{
            id,message,type
        }]
        settoasts(newtoasts)
        timeref.current[id] = setTimeout(()=>closeToast(id),5000)
        
    }
    const closeToast = (id)=>{
        clearTimeout(timeref.current[id]);
        delete timeref.current[id];
        settoasts((prevtoast)=>{
            const filtertoast=prevtoast.filter((toast)=>
                {return toast.id !== id
            });
            return filtertoast;
        })
        
    }
   return (
     <div className='container'>
        <div className="toast-container">
            {toasts.map((toast)=>(
                 <div className={`toast ${toast.type}`} key={toast.id}>
                {toast.message}
                <span onClick={()=>closeToast(toast.id)}>&times;</span>
            </div>
            ))}
        </div>
        <div className="button-container">
            <button onClick={()=>showtoast("success message","success")} className='success'>Success</button>
            <button onClick={()=>showtoast("warning message","warning")} className='warning'>Warning</button>
            <button onClick={()=>showtoast("info message","info")} className='info'>Info</button>
            <button onClick={()=>showtoast("danger message","danger")} className='danger'>Danger</button>
        </div>
     </div>
   )
 }
 
 export default ToastContainer
 