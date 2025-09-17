import React, { useEffect, useState } from 'react'

const Usefetch = (apipath,queryTerm = " ") => {
    const [data,setData] = useState([]);
    const key = import.meta.env.VITE_API_KEY;
    const url = `https://api.themoviedb.org/3/${apipath}?api_key=${key}&query=${queryTerm}`;
    
  useEffect(()=>{
    async function fetchMovies(){
        await fetch(url).then((res)=> res.json()).then((data)=>setData(data.results))
    }
    fetchMovies();
  },[url])
  return {data};
}

export default Usefetch
