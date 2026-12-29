import React, { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "./App.css";
import kt from './photos/kt.jpg'

function ContactUs() {
    const [emailStatus, setEmailStatus] = useState("");

    return (
        <div className="site-shell contact-page">
            <Navbar />

            <main className="contact-content section-pad">
                <div className="contact-heading">
                    <h1>Get in <em>touch.</em></h1>
                    <p>Share your details and our team will be in touch.</p>
                    <figure className="contact-image">
                        <img src={kt} alt="Two women sharing a friendly conversation over coffee" loading="lazy" />
                    </figure>
                </div>
                <form className="contact-form" onSubmit={(event) => {
                    event.preventDefault();
                    const formData = new FormData(event.currentTarget);
                    const emailBody = [
                        `Name: ${formData.get("name")}`,
                        `Cell: ${formData.get("cellNumber")}`,
                        "",
                        `Message: ${formData.get("message")}`,
                    ].join("\n");
                    const mailto = `mailto:gwalamhlaba@gmail.com?subject=${encodeURIComponent("Inquiry from HoldOn 2Yo Dreams")}&body=${encodeURIComponent(emailBody)}`;
                    try {
                        window.location.href = mailto;
                        setEmailStatus("Your email app should open with the inquiry ready. Press Send there to complete it.");
                    } catch {
                        setEmailStatus("We couldn't open your email app. Please email gwalamhlaba@gmail.com directly.");
                    }
                }}>
                    <label htmlFor="contact-name">Name</label>
                    <input id="contact-name" name="name" type="text" autoComplete="name" placeholder="eg: Susan Smith" pattern="[A-Za-zÀ-ÖØ-öø-ÿ ]+" title="Use letters and spaces only." onChange={(event) => { event.target.value = event.target.value.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ ]/g, ""); }} required />

                    <label htmlFor="contact-cell">Cell number</label>
                    <input id="contact-cell" name="cellNumber" type="tel" inputMode="numeric" autoComplete="tel" placeholder="eg: 0812345678" pattern="[0-9]{10}" minLength="10" maxLength="10" title="Enter exactly 10 digits, with no spaces or symbols." onChange={(event) => { event.target.value = event.target.value.replace(/\D/g, "").slice(0, 10); }} required />

                    <label htmlFor="contact-email">Email address</label>
                    <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />

                    <label htmlFor="contact-message">Enquiry</label>
                    <textarea id="contact-message" name="message" rows="5" placeholder="Describe how we can help..." required />

                    <button type="submit">Send enquiry <span aria-hidden="true">↗</span></button>
                    {emailStatus && <p className="contact-form-status" role="status">{emailStatus}</p>}
                </form>
            </main>

            <Footer />
        </div>
    );
}

export default ContactUs;
