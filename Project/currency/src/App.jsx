import { useEffect, useState } from 'react';
import axios from "axios";

import './App.css'

function App() {
  const [amount,setamt] = useState(1);
  const[fromcurrency,setfromcurrency] = useState("USD");
  const[tocurrency,settocurrency] = useState("INR");
  const[convertedamt,setconvertedamt] = useState(null);
  const [exchangeRate,setExchangeRate] = useState(null)

  useEffect(()=>{
    const getExchangeRate= async ()=>{
      try{
          let url = `https://api.exchangerate-api.com/v4/latest/${fromcurrency}`;
          const res= await axios.get(url);
          //console.log(res);
          setExchangeRate(res.data.rates[tocurrency])
      }catch(e){
        console.error("Error fetching exchange rate",e);
      }
    };
    getExchangeRate();
  },[fromcurrency,tocurrency ]);

  useEffect(()=>{
    if(exchangeRate!==null){
      setconvertedamt((amount*exchangeRate).toFixed(2));
    }
  },[amount,exchangeRate])


  const handleamountChange = (e)=>{
    const value = parseFloat(e.target.value);
    setamt(isNaN(value)?0:value)
  }

  const handlefromcurrency = (e)=>{
    setfromcurrency(e.target.value);
  }

  const handletocurrency = (e)=>{
    settocurrency(e.target.value);
  }

  return (
    <>
      <div className='currency-converter'>
        <div className='box'></div>
        <div className='data'>
         <h1>Currency Converter</h1>
         <div className='input-container'>
            <label htmlFor="amt">Amount:</label>
            <input type="number"  id="amt" value={amount} 
            onChange={handleamountChange}/>
         </div>
         <div className='input-container'>
            <label htmlFor="fromcurrency">From Currency:</label>
            <select  id="fromcurrency" value={fromcurrency} onChange={handlefromcurrency}>
              <option value="USD">USD- UNITED STATES DOLLAR</option>
              <option value="EUR">EUR- Euro</option>
              <option value="GBP">GBP- British Pound Sterling</option>
              <option value="JPY">JPY- Japanese Yen</option>
              <option value="AUD">AUD- Australian Dollar</option>
              <option value="CAD">CAD- Canadian Dollar</option>
              <option value="CNY">CNY- Chineese Yuan</option>
              <option value="INR">INR- Indian Rupee</option>
              <option value="BRL">BRL- Brazilian Real</option>
              </select>
         </div>
         <div className='input-container'>
            <label htmlFor="tocurrency">To Currency:</label>
            <select  id="tocurrency" value={tocurrency}
            onChange={handletocurrency}>
              <option value="USD">USD- UNITED STATES DOLLAR</option>
              <option value="EUR">EUR- Euro</option>
              <option value="GBP">GBP- British Pound Sterling</option>
              <option value="JPY">JPY- Japanese Yen</option>
              <option value="AUD">AUD- Australian Dollar</option>
              <option value="CAD">CAD- Canadian Dollar</option>
              <option value="CNY">CNY- Chineese Yuan</option>
              <option value="INR">INR- Indian Rupee</option>
              <option value="BRL">BRL- Brazilian Real</option>
              </select>
         </div>
         <div className='result'>
          <p> {amount} {fromcurrency} is equal to {convertedamt} {tocurrency}</p>
         </div>
        </div>
      </div>
    </>
  )
}

export default App
