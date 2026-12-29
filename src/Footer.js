import React from "react";
import { Link } from "react-router-dom";
import logo from "./photos/footer-logo.png"

function Footer() {
    return (
        <footer className="site-footer">
            <div className="footer-brand-section">
                <Link className="brand footer-brand" to="/" aria-label="HoldOn 2Yo Dream home">
                    <span className="brand-name"><img src={logo} alt="HoldOn 2Yo Dream" /></span>
                </Link>
            </div>

            <nav className="footer-navigation" aria-label="Footer navigation">
                <h2>Explore</h2>
                <Link to="/AboutUs">About Us</Link>
                <Link to="/How">How It Works</Link>
                <Link to="/Resources">Resources</Link>
                <Link to="/Reg">Registration</Link>
                <Link to="/FAQ">Frequently Asked Questions</Link>
                <Link to="/ContactUs">Get In Touch</Link>
            </nav>

            <div className="footer-social">
                <h2>Follow us</h2>
                <div className="social-links">
                    <a href="https://example.com/facebook" aria-label="Facebook (placeholder link)" target="_blank" rel="noreferrer">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2v2.2H7.7V13h2.7v8h3.1Z" /></svg>
                    </a>
                    <a href="https://example.com/instagram" aria-label="Instagram (placeholder link)" target="_blank" rel="noreferrer">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle className="social-icon-dot" cx="17.7" cy="6.7" r=".8" /></svg>
                    </a>
                    <a href="https://example.com/twitter" aria-label="Twitter (placeholder link)" target="_blank" rel="noreferrer">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 5.9c-.7.3-1.4.5-2.2.6a3.8 3.8 0 0 0 1.7-2.1 7.5 7.5 0 0 1-2.4.9 3.8 3.8 0 0 0-6.6 2.6c0 .3 0 .6.1.9a10.8 10.8 0 0 1-7.8-4 3.8 3.8 0 0 0 1.2 5.1 3.7 3.7 0 0 1-1.7-.5v.1a3.8 3.8 0 0 0 3 3.7 3.8 3.8 0 0 1-1.7.1 3.8 3.8 0 0 0 3.5 2.6A7.7 7.7 0 0 1 3.5 17a10.8 10.8 0 0 0 16.6-9.1v-.5A7.7 7.7 0 0 0 22 5.9Z" /></svg>
                    </a>
                </div>
            </div>

            <div className="footer-bottom">
                <span>© 2026 HoldOn 2Yo Dream</span>
                <a href="#top">Back to the top ↑</a>
                <span>Designed by <a style={{ fontStyle: 'italic', color: 'black' }} href="https://example.com/twitter" aria-label="Twitter (placeholder link)">Mhlabunzima Gwala</a>
                </span>
            </div>
        </footer>
    );
}

export default Footer;
