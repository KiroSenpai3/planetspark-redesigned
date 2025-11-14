import React from "react";
import "./Sidebar.css";

const Sidebar = ({ isOpen, toggleSidebar }) => {
  return (
    <>
      {/* Overlay */}
      <div
        className={`sidebar-overlay ${isOpen ? "active" : ""}`}
        onClick={toggleSidebar}
      ></div>

      <div className={`sidebar ${isOpen ? "open" : ""}`}>
        <button className="close-btn" onClick={toggleSidebar}>
          ×
        </button>

        <ul className="sidebar-links">
          <li><a href="#home" onClick={toggleSidebar}>Home</a></li>
          <li><a href="#programs" onClick={toggleSidebar}>Programs</a></li>
          <li><a href="#store" onClick={toggleSidebar}>Store</a></li>
          <li><a href="#teachers" onClick={toggleSidebar}>Teachers</a></li>
          <li><a href="#reviews" onClick={toggleSidebar}>Reviews</a></li>
          <li><a href="#careers" onClick={toggleSidebar}>Careers</a></li>
          <li><a href="#blog" onClick={toggleSidebar}>Blog</a></li>
          <li><a href="#contact" onClick={toggleSidebar}>Contact Us</a></li>
        </ul>

        <div className="sidebar-actions">
          <button className="trial-btn">Book Your Free Trial</button>
          <button className="login-btn">Login</button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
