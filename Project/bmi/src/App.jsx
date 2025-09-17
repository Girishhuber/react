import { useState } from 'react'

import './App.css'

function App() {
  const[height,setHeight] = useState("");
  const[weight,setWeight] = useState("");
  const[bmi,setBmi] = useState(null);
  const[bmistatus,setBmistatus] = useState(0);
  const[errormessage,setErrorMsg] = useState()


  const  calculatebmi = ()=>{
    const isheight = /^\d*$/.test(height);
    const isweight = /^\d*$/.test(weight);
    if (isheight && isweight){
      const heightinMeters = height/100;
      const bmiValue = weight/(heightinMeters *heightinMeters);
      setBmi(bmiValue.toFixed(2));
      if (bmiValue<18.5){
        setBmistatus("UnderWeight");
      }
      else if(bmiValue>18.5 && bmiValue<24.9){
        setBmistatus("Normal Weight");
      }
      else if (bmiValue>25 && bmiValue<29.9){
        setBmistatus("Over Weight");
      }
      else{
        setBmistatus("Obese");
      }
      setErrorMsg("");
    }
    else{
      setBmi(null);
      setBmistatus("");
      setErrorMsg(" Please Enter valid Numeric valie for height and weight")
    }
  };

  return (
    <>
      <div className='bmi-container'>Test
        <div className='box'></div>
        <div className='data'>
          <h1>BMI CALCULATOR</h1>
          {errormessage && <p className='Error'>{errormessage}</p>}
          <div className='input-container'>
            <label htmlFor="height">Height(cm):</label>
            <input type="text" id = "height" value = {height} onChange = {(e)=>setHeight(e.target.value)}/>
          </div>
          <div className='input-container'>
            <label htmlFor="weight">Weight(kg):</label>
            <input type="text" id = "weight"value = {weight} onChange = {(e)=>setWeight(e.target.value)}/>
          </div>
          <button onClick={calculatebmi}>Calculate Bmi</button>
          {bmi!=null &&(
            <div className='result'>
            <p>Your Bmi is:{bmi}</p>
            <p>Status:{bmistatus}</p>
          </div>
          )}
        </div>
      </div>
    </>
  )
}

export default App
