import React, { useState } from "react";
import "./Navbar.css";
import Sidebar from "./Sidebar";
import logo from "./planetspark-logo.webp";

const Navbar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-logo">
          <img src={logo} alt="PlanetSpark Logo" />
        </div>

        <ul className="navbar-links">
          <li><a href="#programs">PROGRAMS</a></li>
          <li><a href="#courses">COURSES</a></li>
          <li><a href="#about">ABOUT</a></li>
          <li><a href="#pricing">PRICING</a></li>
          <li><a href="#download">DOWNLOAD OUR APP</a></li>
        </ul>

        <div className="navbar-buttons">
          <button className="trial-btn">Book Your Free Trial</button>
          <button className="login-btn">Login</button>
          <div className="menu-icon" onClick={toggleSidebar}>
            ☰
          </div>
        </div>
      </nav>

      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
    </>
  );
};

export default Navbar;