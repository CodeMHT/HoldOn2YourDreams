import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "./App.css";
import registrationPhoto from "./photos/stage.png";
import menteeForm from "./photos/HoldOn 2Yo Dream Mentee Registration Form.pdf";
import mentorForm from "./photos/HoldOn 2Yo Dream Mentor Registration Form.pdf";

const registrationForms = [
    { title: "For Mentees", description: "Download the mentee registration form to tell us about your goals and the support you are looking for.", file: menteeForm, fileName: "HoldOn-2Yo-Dream-Mentee-Registration-Form.pdf" },
    { title: "For Mentors", description: "Download the mentor registration form to share your experience, interests and how you would like to support a young person.", file: mentorForm, fileName: "HoldOn-2Yo-Dream-Mentor-Registration-Form.pdf" },
];

function DownloadIcon() {
    return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
            <path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5M4 17.5V21h16v-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function Registration() {
    return (
        <div className="site-shell registration-page">
            <Navbar />
            <main>
                <section className="registration-hero" style={{ "--registration-image": `url("${registrationPhoto}")` }}>
                    <div className="registration-hero-content">
                        <h1>Registration</h1>
                    </div>
                </section>

                <section className="registration-downloads" aria-labelledby="registration-download-heading">
                    <div className="registration-section-heading">
                        <h2 id="registration-download-heading">Choose your <em>form.</em></h2>
                        <p>Download the form for your role, complete it, and follow the instructions included in the document.</p>
                    </div>
                    <div className="registration-card-grid">
                        {registrationForms.map((form, index) => (
                            <article className="registration-card" key={form.title}>
                                <span className="registration-card-number">0{index + 1}</span>
                                <div>
                                    <h3>{form.title}</h3>
                                    <p>{form.description}</p>
                                </div>
                                <a className="registration-download-button" href={form.file} download={form.fileName} aria-label={`Download ${form.title.toLowerCase()} registration form`}>
                                    <DownloadIcon />
                                    <span>Download form</span>
                                </a>
                            </article>
                        ))}
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}

export default Registration;
