import React from 'react'
import HeaderLogo from './utilitis/Assets';

const Header = () => {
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
        </ul>
      </div>
    </div>
  );
};

export default Header
