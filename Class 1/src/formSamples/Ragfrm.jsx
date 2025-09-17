import { useState } from "react"


const Ragfrm = () => {
    const [user,setUser] = useState({
    name:"Ram Kumar",
    age:25,
    gender:"Male",
    isMarried: true,
    country: "India"
});


    function changeHandler(e){
        const names = e.target.name;
        const value = e.target.type === "checkbox"? e.target.checked:e.target.value;
        setUser({...user,[names]:value});
    }
  return (
    
    <>
        <table>
            <tbody>
                <tr>
                   <td>Name</td> 
                   <td>{user.name}</td>
                </tr>
                <tr>
                    <td>Age</td>
                    <td>{user.age}</td>
                </tr>
                <tr>
                    <td>Gender</td>
                    <td>{user.gender}</td>
                </tr>
                <tr>
                    <td>isMarried</td>
                    <td>{user.isMarried?"Married":"Not Married"}</td>
                </tr>
                <tr>
                    <td>Country</td>
                    <td>{user.country}</td>
                </tr>
            </tbody> 
        </table>
        <form>
            <input type="text" placeholder="Fullname" name="fullname" value = {user.name} onChange={changeHandler} />
            <input type="number" placeholder="Age" name="age" value={user.age} onChange={changeHandler}/>
            <div>
                <label htmlFor="male">
                    <input type="radio" name = "gender" id = "male" checked={user.gender=="Male"} value="Male" onChange={changeHandler} />
                    Male
                </label>
                <label htmlFor="female">
                    <input type="radio"  name="gender" id = "Female"checked={user.gender=="Female"} value="Female" onChange={changeHandler}/>Female
                </label>
            </div>
            <label htmlFor="ismarried">
            <input type="checkbox"  id="ismarried"  value={user.isMarried} checked = {user.isMarried} onChange={changeHandler} name="isMarried"/>IsMarried
            </label>
            <div className="select-div">
                <label htmlFor="country">Select Country
                <select name="country" id="country" value={user.country} onChange={changeHandler}>
                    <option value="India">India</option>
                    <option value="USA">USA</option>
                    <option value="UK">UK</option>
                </select>
                </label>
            </div>
            
        </form>
    </>
  );
};

export default Ragfrm
