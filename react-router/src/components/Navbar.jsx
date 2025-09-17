import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

const Navbar = () => {
    //used for programmatic routing
    const navigate =useNavigate();
  return (
    <div>
      <div className="logo">
        <h3>Girish</h3>
        <ul>
          <NavLink to="/">
            <li>Home</li>
          </NavLink>
          <NavLink to="products">
            <li>Product</li>
          </NavLink>
          <NavLink to="/about">
            <li>About</li>
          </NavLink>
          <NavLink to='/contact'>
            <li>Contact</li>
          </NavLink>
          <NavLink to='/users'>
            <li>Users</li>
          </NavLink>
        </ul>
        <button onClick={()=>navigate("/login",{replace:true})}>Login</button>
      </div>
    </div>
  );
};

export default Navbar;
