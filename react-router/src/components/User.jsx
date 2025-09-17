import React from 'react'
import { useLoaderData, useParams } from 'react-router-dom'

const User = () => {
    const {id} = useParams();
    const user= useLoaderData();
  return (
    <div>
      {user.name}
      {id}
    </div>
  )
}

export default User
