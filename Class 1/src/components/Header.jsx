// import React from "react";

// export const Header= ()=>{
//     return React.createElement("div",null,React.createElement("h1",{className:"bannerText"},"Tutor Joes"),
// React.createElement("p",{className:"slogan"},"Learn more Be smart"))
// }
const Header = () => {
  let customCss = "code";
  const isLoggedin = false;
  const greeting = isLoggedin?<p>Welcome to my website</p>: <p>Please Login in</p>;
  const items = ['item1','item2','item3'];
  return (
     <>
         <div>
             <h1 className="bannerText">Tutor Joes</h1>
             <p className="slogan">Learn more be smart</p>
             <p className= {customCss} style = {{fontSize:"20px"
             }}>25+45 = {25+45}</p>
             <p>{greeting}</p>

             {/* JSx with lists */}
             <ul>
             {items.map((item,index)=>(<li key={index} >{item}</li>))}
             </ul>
         </div>
     </>
   )
 }

export default Header;
