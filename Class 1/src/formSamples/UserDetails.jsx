import { useState } from "react";


const UserDetails = () => {
    const[user,setUser] = useState({name:"Ram",age:21})
    
    function changeHandler(e){
        setUser({...user,[e.target.name]:e.target.value})

    }
  return (
    <>
    <h2>
        {user.name},{user.age}
    </h2>
    <form action=""> 
        <input type="text" placeholder="Enter User Name" onChange= {changeHandler} name="name" /><br></br>
        <input type="text" placeholder="Enter User Age" onChange= {changeHandler} name="age" />
    </form>
    </>
  )
}

export default UserDetails

