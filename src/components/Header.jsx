import React from "react";
import { NavLink } from "react-router-dom";
import { ReactComponent as LogoIcon } from "../assets/icon.svg"; // ✅ Import as React component

export default function Sidebar() {
  return (
    <div className="sidebar">
      <div className="top-section">
        <div className="logo">

<LogoIcon border-radius="20px" width="80" height="80" />

          
        </div>
        <div className="title">QueueLess</div>
        <nav className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/detection">Detection</NavLink>
          <NavLink to="/checkout">Bill</NavLink>
        </nav>
      </div>

      <div className="bottom-section">
        <NavLink to="/about">About Us</NavLink>
      </div>
    </div>
  );
}
