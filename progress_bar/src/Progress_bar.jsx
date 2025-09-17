import React, { useEffect, useState } from 'react'

const Progress_bar = () => {
    const [bar,setbar] = useState(0);
    useEffect(()=>{
        const interval = setInterval(()=>{
            setbar((prevbar)=>{
                if(prevbar>=100){
                    clearInterval(interval);
                }
                return Math.min(prevbar+5,100);
            });
            

        },150)
        return ()=>{
                clearInterval(interval)
            };
    },
    []);
  return (
    <div className='progress-container'>
      <div className="progress" style={{transform:`translateX(${bar-100}%)`}}>

      </div>
    </div>
  )
}

export default Progress_bar
