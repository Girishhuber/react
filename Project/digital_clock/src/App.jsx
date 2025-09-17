//import { useEffect,useState } from 'react'
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const[currtime,setcurrtime] = useState(new Date());
  useEffect(()=>{
    const timer = setInterval(()=>{
      setcurrtime(new Date())
    },1000)
    return ()=>clearInterval(timer);
  },[])

  const formathr=(hour)=>{
    return hour==0?12:hour>12?hour-12:hour;
  }

  const getMedian=(hour)=>{
    return hour<12?"A.M":"P.M";
  }

  const formatleadzero = (hour)=>{
    return hour<10?`0${hour}`:hour
  }

  const formatDate=(date)=>{
    const options ={weekday:"long", year:"numeric", month:"long", day:"numeric"}
    return date.toLocaleDateString(undefined,options);
  }
  return (
    <>
    <div className='container'>
      <h1>Digital Clock</h1>
      <div className = "time">{formatleadzero(formathr(currtime.getHours()))}:{formatleadzero(currtime.getMinutes())}:{formatleadzero(currtime.getSeconds())} {getMedian(currtime.getHours())}</div>
      <div className='date'>{formatDate(currtime)}</div>
    </div>
    </>
  )
}

export default App
