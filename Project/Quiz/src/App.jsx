import { useEffect, useState } from 'react'
import questiondata from './questions.json'

import './App.css'

function App() {
  const[currentquestion,setcurrentquestion] = useState(0);
  const[score,setscore] =  useState(0);
  const [showscore,setshowscore] = useState(false)
  const[timer,settimer] = useState(20)

  useEffect(()=>{
    let interval;
    if (timer>0 && !showscore){
      interval = setInterval(()=>{
        settimer((prevtimer)=>prevtimer-1)
      },1000)
    }
    else{
      clearInterval(interval)
      setshowscore(true)
    }
    return ()=> clearInterval(interval)
  },[timer,showscore])
  
  const handle_ans = (option)=>{
    if (option  == questiondata[currentquestion].correct){
      setscore(score+1)
    }
    else{
      setshowscore(true)
    }
    if (currentquestion<questiondata.length-1){
      setcurrentquestion(currentquestion+1)
      settimer(20)
    }
    else{
      setshowscore(true)
      setshowscore(true)
    }
  }

  const handle_restart = ()=>{
    setcurrentquestion(0);
    setscore(0);
    settimer(20);
    setshowscore(false)
  }
  return (
    <>
      <div className='Quiz-app'>
        {showscore?<div className='score-section'>
          <h2>Your Score : {score}/{questiondata.length}</h2>
          <button onClick={handle_restart}>Restart</button>
        </div>:
        <div className='Question-section'>
        <h2>Question {currentquestion+1}</h2>
        <p>{questiondata[currentquestion].question}</p>
        <div className='options'>
          {questiondata[currentquestion].options.map((option)=>(
            <button onClick={()=>handle_ans(option)} key={option}>{option}</button>
        ))}
          
        </div>
        <div className='timer'>
            Time left : <span>{timer}s</span>
          </div>
      </div>
    }
    </div>
        
    </>
  )
}

export default App
