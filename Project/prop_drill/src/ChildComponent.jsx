import React, { useContext } from 'react'
import { Grandcontext } from './Grandparent'

const ChildComponent = ({handleclick}) => {
  const value = useContext(Grandcontext);
  return (
    <div className='box'>
      <h3>Child Component</h3>
      <p>{value}</p>
      <button onClick={handleclick}>Click</button>
    </div>
  )
}

export default ChildComponent
