import PropTypes from "prop-types";
const userData = [
    {
        name:"Arun",
        city:"Coimbatore",
        description:"Fresher",
        skills :["C++","Html","Python","JavaScipt","Sql"],
        online :false,
        profile: "images/image1.jpeg",
    },
    {
        name:"Girish",
        city:"Coimbatore",
        description:"Fresher",
        skills :["C++","Html","Python","JavaScipt","Sql"],
        online :true,
        profile: "images/image1.jpeg",
    }
]

function User(props){
    return <div className="card-container">
        <span className = {props.online? "pro online":"pro offline"}>{props.online?"Online":"Offline"}</span>
        <img  className = "img" src={props.profile} alt="User" />
        <h3>{props.name}</h3>
        <h3>{props.city}</h3>
        <p>{props.description}</p>
        <div className="buttons">
            <button className="primary">Message</button>
            <button className="primary outline">Following</button>
        </div>
        <div className="skills">
            <h6>Skills</h6>
            <ul>
                {props.skills.map((skill,index) => (
                    <li key = {index}>{skill}</li>
                ))}
            </ul>
        </div>
    </div>
}

const Usercard = () => {
  return (
    <> 
    {userData.map((user,index)=>(
        <User key = {index} name = {user.name}
        city = {user.city}
        description = {user.description}
        online = {user.online}
        profile = {user.profile}
        skills = {user.skills}

        />
    ))}
    </>
    //   <User name = "Girish" city = "Coimbatore,TamilNadu,India"
    //   description = "Fresher" skills = {["C++","Html","Python","JavaScipt","Sql"]}
    //   online = {true} profile = "public\image1.jpeg"/>
  )
}

User.propTypes = {
    name: PropTypes.string.isRequired,
    city: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    skills : PropTypes.arrayOf(PropTypes.string).isRequired,
    online: PropTypes.bool.isRequired,
    profile: PropTypes.string.isRequired

}



export default Usercard
