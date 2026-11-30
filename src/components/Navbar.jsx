import React, { useState } from 'react';
import Logo from './Logo';
import './Navbar.css';

const links = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // The page is prerendered, so the theme is read from the DOM at click time
  // (the inline script in index.html sets it) and both icons are rendered,
  // with CSS showing the right one. This keeps server and client markup equal.
  const toggleTheme = () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('devoxsec-theme', next); } catch (e) { /* storage blocked */ }
  };

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar" aria-label="Main">
      <div className="nav-container">
        <a href="#hero" className="nav-brand">
          <Logo size={34} decorative />
          <span className="nav-brand-text">
            <b>Devox Omollo</b>
            <small>Developer &amp; Security</small>
          </span>
        </a>

        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
        >
          <span className="theme-icon-dark" aria-hidden="true">☾</span>
          <span className="theme-icon-light" aria-hidden="true">☀</span>
        </button>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="menu-icon"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="nav-menu"
        >
          <span className={`hamburger ${isOpen ? 'open' : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>

        {/* Navigation Links: real hrefs so crawlers can follow them;
            smooth scrolling comes from CSS scroll-behavior. */}
        <ul id="nav-menu" className={`nav-menu ${isOpen ? 'active' : ''}`}>
          {links.map((link) => (
            <li className="nav-item" key={link.id}>
              <a href={`#${link.id}`} onClick={closeMenu}>{link.label}</a>
            </li>
          ))}
          <li className="nav-item nav-cta-item">
            <a href="#contact" className="nav-cta" onClick={closeMenu}>Hire Me</a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
