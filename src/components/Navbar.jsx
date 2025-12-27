import React, { useState } from "react";
import "../assets/css/Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
  {/* LOGO */}
  <div className="logo-box">
    <div className="logo">JY</div>
    <span>JobYaari</span>
  </div>

  {/* NAV LINKS */}
  <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
    <li><a href="#">Home</a></li>

    <li className="dropdown">
      <a className="drop-btn">Jobs <span className="arrow">▾</span></a>
      <div className="dropdown-menu large-dropdown">
        <div className="dropdown-column">
          <h3>Pre-Graduate</h3>
          <a href="#">10th</a>
          <a href="#">12th</a>
          <a href="#">ITI</a>
          <a href="#">Polytechnic</a>
        </div>
        <div className="dropdown-column">
          <h3>Graduate</h3>
          <a href="#">Engineering</a>
          <a href="#">Science</a>
          <a href="#">Arts</a>
          <a href="#">Commerce</a>
        </div>
        <div className="dropdown-column">
          <h3>Post-Graduate</h3>
          <a href="#">Engineering</a>
          <a href="#">Science</a>
          <a href="#">Arts</a>
        </div>
      </div>
    </li>

    <li><a href="#">Blog</a></li>

    <li className="dropdown">
      <a className="drop-btn">Tools <span className="arrow">▾</span></a>
      <div className="dropdown-menu small-dropdown">
        <a href="#">Image Resize</a>
        <a href="#">Document Converter</a>
        <a href="#">Age Calculator</a>
      </div>
    </li>

    <li><a href="#">Category</a></li>
    <li><a href="#">Contact</a></li>
  </ul>

  {/* RIGHT SIDE ACTIONS */}
  <div className="btns">
    <button className="sign-btn">FOLLOW</button>

    {/* HAMBURGER */}
    <div
      className={`hamburger ${menuOpen ? "active" : ""}`}
      onClick={() => setMenuOpen(!menuOpen)}
    >
      <span></span>
      <span></span>
      <span></span>
    </div>
  </div>
</header>

  );
}

export default Navbar;
