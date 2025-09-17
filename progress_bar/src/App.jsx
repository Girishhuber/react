
import { useState } from 'react'
import './App.css'
import Progress_bar from './Progress_bar'

function App() {

  const[show,setshow] = useState(false);
  return (
    <div className='container'>
      {show?<Progress_bar/>: ""}
      <button onClick={()=>setshow(!show)}>
        Toggle Progress
      </button>
    </div>
  )
}

export default App
