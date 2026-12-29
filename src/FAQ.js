import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "./App.css";
import faqPhoto from "./photos/faq.png";

const questions = [
    ["What is the HoldOn 2Yo Dream mentorship programme?", "It is a structured programme that brings mentors and mentees together to build a supportive relationship around the mentee’s development goals. Participants receive training, practical resources and support from the HoldOn 2Yo Dream team."],
    ["Who can apply to be a mentee?", "The programme is for women and men under 40 who are motivated to grow, open to feedback and ready to identify three goals and the support they would like from a mentor."],
    ["Who can become a mentor?", "Mentors should be working professionals with more than five years of work experience who are willing to listen, share their experience and commit time to supporting a young person."],
    ["How do I apply?", "Download the registration form for your role from the Registration page. Mentees should describe their three goals and the support they are looking for. Mentors should share their qualifications and areas of interest."],
    ["How are mentors and mentees matched?", "The team reviews applications and matches each mentor with one mentee, taking the mentor’s experience and interests and the mentee’s goals and support needs into account. Applicants will be informed of the outcome."],
    ["What happens after a match is made?", "Mentors and mentees attend training and the programme launch, agree on goals and ground rules, then meet for ongoing mentoring. They take part in check-ins and reviews before the programme closes."],
    ["How long does the programme run?", "The programme runs from March to November each year. Mentor and mentee pairs agree on their session arrangements; check the How It Works page for the latest programme details."],
    ["Where can I get the registration forms?", "Visit the Registration page to download either the mentee or mentor form."],
];

function FAQ() {
    return (
        <div className="site-shell faq-page">
            <Navbar />
            <main>
                <section className="faq-hero" style={{ "--faq-hero-image": `url("${faqPhoto}")` }}>
                    <div className="faq-hero-content">
                        <h1>Frequently Asked Questions</h1>
                        <p>Find answers to common questions about the HoldOn 2Yo Dream mentorship programme.</p>
                    </div>
                </section>
                <section className="faq-list-section" aria-labelledby="faq-list-heading">
                    <div className="faq-list-heading">
                        <span className="eyebrow">Your questions, answered</span>
                        <h2 id="faq-list-heading">Good to <em>know.</em></h2>
                    </div>
                    <div className="faq-list">
                        {questions.map(([question, answer], index) => (
                            <details className="faq-item" key={question}>
                                <summary>
                                    <span className="faq-item-number">{String(index + 1).padStart(2, "0")}</span>
                                    <span>{question}</span>
                                    <span className="faq-item-toggle" aria-hidden="true">+</span>
                                </summary>
                                <p>{answer}</p>
                            </details>
                        ))}
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}

export default FAQ;
