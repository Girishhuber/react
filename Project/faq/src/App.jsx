/* eslint-disable react/prop-types */
import { useState } from 'react';
import './App.css'

const FaqItem = ({question,ans})=>{
  const[show,setshow] = useState(false);


  const toggleShow = ()=>{
    setshow(!show);
  }
  return (
    <div className={`faq-item ${show? "active": ""}`}>
        <div className="faq-item-header" onClick={toggleShow}>{question}</div>
        <div className="faq-item-body">
          <div className="faq-item-body-content">
            {ans}
          </div>
        </div>
    </div>
  )
}
const data=[
  { id:1, question:"What is React", answer:"React is a front-end JavaScript library for building user interface or UI components"},
  {id:2, question:"What are the benefits of React" , answer:"Some of the benefits of react are : it is fast,scalable,modular,easy to debug and supportsserver-side rendering"},
  {id:3, question: "What are the main concepts of React", answer:"Some of the main concepts of react are: components,props,state,hooks,lifecycle methods and jsx"},
]

const Faqaccordion = ({data})=>{
  return (
    <div className='faq-accordian'>
        <h2>FAQs</h2>
        {data.map((item)=>(
          <FaqItem key = {item.id} question = {item.question} ans = {item.answer}/>
        ))}
    </div>
  )
};



function App() {
  

  return (
    <>
      <div className='App'>
        <Faqaccordion data = {data}/>
      </div>
    </>
  );
}

export default App
