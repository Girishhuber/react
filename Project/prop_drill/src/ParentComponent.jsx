import React from 'react'
import ChildComponent from './ChildComponent'

const ParentComponent = () => {
  const handle_click = ()=>{
    console.log("Button")
  }
  return (
    <div className='box'>
        <h3>Parent Component</h3>
        <ChildComponent handleclick = {handle_click}/>
      
    </div>
  )
}

export default ParentComponent
