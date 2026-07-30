import React from 'react'
import HeaderLogo from '../utilitis/Assets';
import { useState } from 'react';

const Header = () => {
  const [btnName,setBtnName]=useState("Login")
  return (
    <div className="header">
      <div className="logo-container">
      <img className="logo" src={HeaderLogo}/>
      </div>
      <div className="nav-container">
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Cart</li>
          <button className='log-in' 
          onClick={()=>{
            btnName==="Login" ? setBtnName("LogOut") :
            setBtnName("Login")
          }}>{btnName}</button>
        </ul>

      </div>
    </div>
  );
};

export default Header
