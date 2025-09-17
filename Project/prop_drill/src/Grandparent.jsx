/* eslint-disable react-refresh/only-export-components */
import React, { createContext } from 'react'
import ParentComponent from './ParentComponent';

export const Grandcontext = createContext();

const Grandparent = () => {
    const data = 'Hello from Grandparent';
  return (
    <div className='box'>
        <h3>Grandparent Component</h3>
        <Grandcontext.Provider value = {data}>
        <ParentComponent/>
        </Grandcontext.Provider>
      
    </div>
  )
}

export default Grandparent
