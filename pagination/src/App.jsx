
import { useState } from 'react'
import './App.css'
import { useEffect } from 'react'

function App() {
  const[loading,setLoading] = useState(true)
  const[data,setData] = useState([])

  const [currPage,setCurrPage] = useState(1);
  const [postPerpage,setPostprePage] = useState(10);
  
  //fetching data from api
  useEffect(()=>{
    const fetchdata = async()=>{
      try{
      const res = await fetch("https://jsonplaceholder.typicode.com/posts");
      const result = await res.json();
      setData(result);
      setLoading(false)
      }
      catch(e){
        console.log(e);
        
      }
    }
    fetchdata();
  },[])
  const indexoflastpost = currPage*postPerpage;
  const firstindex = indexoflastpost-postPerpage;
  const currposts = data.slice(firstindex,indexoflastpost)
  const totalPages = Math.ceil(data.length/postPerpage)
  const paginate = (page)=> setCurrPage(page);
  if (loading) return <p>Loading...</p>
  return (
    <>
     <h2>Simple Pagination</h2>
     <ul>
      {currposts.map((item)=>(
        <li key={item.id}>{item.title}</li>
      ))}
     </ul>
      <div className="pagination">
      <button onClick={()=>paginate(1)}>First</button>
      <button disabled={currPage===1} onClick={()=> paginate(currPage-1>1?currPage-1:1)}>Prev</button>
      {
        new Array(totalPages).fill(0).map((_,index)=>(
          <button className = {`button ${currPage==index+1?"active":"notactive"}`}  onClick={()=>setCurrPage(index+1)} key={index+1}>{index+1}</button>
        ))
      }
      <button disabled = {currPage===totalPages}onClick={()=> paginate(currPage+1<=totalPages?currPage+1:totalPages)}>Next</button>
      <button onClick={()=>paginate(totalPages)}>Last</button>
      </div>
    </>
  )
}

export default App
