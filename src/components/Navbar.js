import React from "react";
import emblem from "../assets/emblem.png";
import pmModi from "../assets/pm-modi.png";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <img src={emblem} alt="Emblem" className="logo" />
        <h2>PM Internship Scheme</h2>
        <span className="mca">Ministry of Current Affairs (MCA)</span>
      </div>
      <div className="nav-right">
        <img src={pmModi} alt="PM Modi" className="pm-logo" />
      </div>
    </nav>
  );
}

export default Navbar;
