import {useEffect, useState } from "react";
import "./Advice.css"; 
import PropTypes from "prop-types";

const AdviceApp = () => {
    const [advice,setAdvice] = useState("Please Click Button to Get Advice ");
    const[count,setCount] = useState(0);
    async function change(){
        const advi = await fetch("https://api.adviceslip.com/advice");
        const data = await advi.json();
        setAdvice(data.slip.advice);
        setCount(count+1);
        }
    useEffect(function(){
      change();
    },[])
    
    
  return (
    <div>
      <h1>{advice}</h1>
      <button onClick={change}>Get Advice</button>
      <Counter count ={count} />
     
    </div>
  )
}

function Counter(props){
  return (
  // eslint-disable-next-line react/prop-types
  <p>You have read <b>{props.count}</b> pieces of advice</p>
  );
}

Counter.proptype={
  count:PropTypes.number.isRequired,

};

export default AdviceApp
