import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from './photos/logo.png'

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="site-header" id="top">
            <Link className="brand" to="/" aria-label="HoldOn 2Yo Dream home">
                <span className="brand-name"><img className="navbar-logo" src={logo} alt="HoldOn 2Yo Dream" /></span>
            </Link>
            <button
                className="nav-menu-toggle"
                type="button"
                aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={menuOpen}
                aria-controls="site-navigation"
                onClick={() => setMenuOpen((open) => !open)}
            >
                <svg className="nav-menu-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <path d={menuOpen ? "M5 5l14 14M19 5 5 19" : "M3 6h18M3 12h18M3 18h18"} />
                </svg>
                <span>{menuOpen ? "Close" : "Menu"}</span>
            </button>
            <nav id="site-navigation" className={menuOpen ? "mobile-menu-open" : ""} aria-label="Main navigation">
                <Link to="/AboutUs" onClick={() => setMenuOpen(false)}>About Us</Link>
                <Link to="/How" onClick={() => setMenuOpen(false)}>How It Works</Link>
                <Link to="/Reg" onClick={() => setMenuOpen(false)}>Registration</Link>
                <Link to="/Resources" onClick={() => setMenuOpen(false)}>Resources</Link>
                <span className="nav-contact-group">
                    <Link to="/ContactUs" onClick={() => setMenuOpen(false)}>Get In Touch</Link>
                    <Link className="faq-nav-link" to="/FAQ" aria-label="Frequently asked questions" onClick={() => setMenuOpen(false)}>?</Link>
                </span>
            </nav>
        </header>
    );
}

export default Navbar;