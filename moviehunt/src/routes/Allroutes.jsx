import React from 'react'
import { Route, Routes } from 'react-router-dom'
import MovieList from '../pages/Movielist'

const Allroutes = () => {
    
  return (
    <>
    <Routes>
        <Route path='/' element={<MovieList title = "Your Guide to Great movies" apipath="movie/now_playing"/> }/>
        <Route path='/movies/popular' element = {<MovieList title = 'Popular movies' apipath="movie/popular"/>}/>
        <Route path='movies/top-rated' element={<MovieList title = "Top-Rated Movies" apipath="movie/top_rated"/>}/>
        <Route path='movies/upcoming' element={<MovieList title = "Upcoming Movies" apipath="movie/upcoming"/>}/>
    </Routes>
    
    </>
  )
}

export default Allroutes
