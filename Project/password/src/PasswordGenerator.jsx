
import { useState } from "react"
import "./App.css"

const PasswordGenerator = () => {
  const [length,setlength] = useState(8);
  const [includeUppercase,setIncludeUppercase] = useState(true);
  const [includelowercase,setIncludelowercase] = useState(true);
  const [includenumbres,setIncludenumbers] = useState(true);
  const [includesymbols,setIncludesymbols] = useState(true);
  const[password,setpassword] = useState(" ")


  const genratepass = ()=>{
    let charset="";
    if (includeUppercase) charset+="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (includelowercase) charset+= "abcdefghijklmnopqrstuvwxyz";
    if (includenumbres) charset+="0123456789";
    if (includesymbols) charset+= "!@#$%^&*()_-+=";
    let genratedpsss = "";
    for(let i =0;i<length;i++){
      const randomIndex = Math.floor(Math.random()*charset.length);
      genratedpsss+=charset[randomIndex]
    }
    setpassword(genratedpsss)
  }
  const copytoclipboard = ()=>{
    navigator.clipboard.writeText(password);
    alert("Password Copied")
  }

  return (
    <div className='passw-container'>
      <h2>Strong Password Generator</h2>
      <div className='input-group'>
        <label htmlFor="num">Password Length</label>
        <input type="number" id = "num" value={length} onChange={(e)=>setlength(parseInt(e.target.value))}/>
      </div>
      <div className='checkbox-group'>
        <input type="checkbox"  id="upper" checked = {includeUppercase}
        onChange={(e)=> setIncludeUppercase(e.target.checked)}/>
        <label htmlFor="upper">Include Uppercase</label>
      </div>
      <div className='checkbox-group'>
        <input type="checkbox"  id="lower" checked={includelowercase}
        onChange={(e)=> setIncludelowercase(e.target.checked)} />
        <label htmlFor="lower">Include Lowercase</label>
      </div>
      <div className='checkbox-group'>
        <input type="checkbox"  id="numbers" checked={includenumbres}
        onChange={(e)=> setIncludenumbers(e.target.checked)}/>
        <label htmlFor="numbers">Include Numbers</label>
      </div>
      <div className='checkbox-group'>
        <input type="checkbox"  id="symbols" checked={includesymbols}
        onChange={(e)=> setIncludesymbols(e.target.checked)}/>
        <label htmlFor="symbols">Include Symbols</label>
      </div>
      <button className='gen-btn' onClick={genratepass}>Genrate Password
      </button>
      <div className='genrated-ps'>
        <input type="text" readOnly value={password}/>
        <button onClick={copytoclipboard} className='cpy-btn'>Copy</button>
      </div>
    </div>
  )
}

export default PasswordGenerator
 