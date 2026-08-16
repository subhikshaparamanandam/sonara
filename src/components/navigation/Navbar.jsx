import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-container">
        {/* Left: Brand Logo */}
        <a href="/" className="navbar-logo" id="nav-logo" onClick={closeMenu}>
          SONARA
        </a>

        {/* Center: Desktop Navigation Links */}
        <nav className="navbar-links">
          <a href="#home" className="nav-link active">Home</a>
          <a href="#experience" className="nav-link">Experience</a>
          <a href="#technology" className="nav-link">Technology</a>
          <a href="#design" className="nav-link">Design</a>
          <a href="#specs" className="nav-link">Specs</a>
        </nav>

        {/* Right: Actions */}
        <div className="navbar-actions">
          <a href="#preorder" className="btn-preorder" id="nav-preorder-btn" onClick={closeMenu}>
            Pre-Order
          </a>
          <button
            className="btn-menu"
            aria-label={menuOpen ? "Close Navigation Menu" : "Open Navigation Menu"}
            aria-expanded={menuOpen}
            id="nav-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {menuOpen && (
        <div className="navbar-mobile-drawer" id="nav-mobile-drawer">
          <nav className="mobile-drawer-links">
            <a href="#home" className="mobile-nav-link" onClick={closeMenu}>01 // Home</a>
            <a href="#experience" className="mobile-nav-link" onClick={closeMenu}>02 // Experience</a>
            <a href="#technology" className="mobile-nav-link" onClick={closeMenu}>03 // Technology</a>
            <a href="#design" className="mobile-nav-link" onClick={closeMenu}>04 // Design</a>
            <a href="#specs" className="mobile-nav-link" onClick={closeMenu}>05 // Specs</a>
          </nav>
          <div className="mobile-drawer-footer">
            <a href="#preorder" className="btn-primary mobile-drawer-btn" onClick={closeMenu}>
              Pre-Order SONARA X1
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

