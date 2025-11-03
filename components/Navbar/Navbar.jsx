"use client";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className="navbar">
        <div className="navbar-wrapper">
          {/* Left Logo */}
          <div className="nav-left">
            <img src="/assets/logo1.png" alt="Esop Guardian Logo" />
          </div>

          {/* Center Links */}
          <div className="nav-center">
            <a href="#">About Us</a>
            <a href="#">Software</a>
            <a href="#">ESOP</a>
            <a href="#">ESOP Grey Cell</a>
            <a href="#">Contact</a>
          </div>

          {/* Right Section */}
          <div className="nav-right">
            <div className="nav-contact">
              <img src="/assets/phone.svg" alt="Phone" />
              <span>+91 9821174156</span>
            </div>
            <button className="nav-button all-btns">
              <span>Book a Demo</span>
              <img src="/assets/arrow-right.svg" alt="Arrow" />
            </button>

            {/* Hamburger Button */}
            <button
              id="hamburger-btn"
              className={`hamburger-menu ${menuOpen ? "is-active" : ""}`}
              onClick={toggleMenu}
              aria-label="Toggle navigation menu"
            >
              <div className="hamburger-icon" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <div
        id="mobile-overlay"
        className={`mobile-overlay ${menuOpen ? "open" : ""}`}
        onClick={closeMenu}
      />

      {/* Mobile Menu Drawer */}
      <div
        id="mobile-nav"
        className={`mobile-menu ${menuOpen ? "open" : ""}`}
      >
        <div className="mobile-links">
          <a href="#" className="active">
            About Us
          </a>
          <a href="#">Software</a>
          <a href="#">ESOP</a>
          <a href="#">ESOP Grey Cell</a>
          <a href="#">Contact</a>
          <a href="tel:+919821174156" className="nav-phone">
            +919821174156
          </a>
          <button className="nav-button all-btns">
            <span>Book a Demo</span>
            <img src="/assets/arrow-right.svg" alt="Arrow" />
          </button>
        </div>
      </div>
    </>
  );
}
