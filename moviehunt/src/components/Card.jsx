import React from 'react'
import backup from "../assets/download.jpg"
import { Link } from 'react-router-dom'
const Card = () => {
  return (
    <div className='col'>
      <div className="card shadow-sm">
        <img src={backup} alt="" className='card-img-top'/>
        <div className="card-body">
            <h5 className='card-title text-primary'>Movie Tile</h5>
            <p className='card-text'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam, a aliquam voluptatum molestias totam debitis!</p>
            <div className='d-flex align-items-center justify-content-between'>
                <Link to="" className='btn btn-sm btn-outline-primary'>Read More</Link>
                <small>
                    <i className='bi bi-star-fill text-warning'></i>
                    7.25|250 review
                </small>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Card
