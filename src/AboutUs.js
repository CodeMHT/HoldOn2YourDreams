import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "./App.css";
import aboutUS from "./photos/aboutUs2.png"

const aboutPhotos = {
    hero: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=2000&q=85",
    mentoring: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85",
    community: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=85",
};

function AboutUs() {
    return (
        <div className="site-shell">
            <Navbar />
            <main className="about-page">
                <section className="about-hero" style={{ "--about-hero-image": `url("${aboutUS}")` }}>
                    <div className="about-hero-content">
                        <h1>About <em>us.</em></h1>
                    </div>
                </section>

                <section className="about-intro section-pad">
                    <div>
                        <h2>A little information<br />About <em>us</em>.</h2>
                    </div>
                    <div className="about-intro-copy">
                        <p>HoldOn 2Yo Dream is a mentorship community that brings young people and experienced professionals together to help turn ambition into action.</p>
                        <p>We create a welcoming space to share knowledge, build confidence and take meaningful steps toward personal and professional goals.</p>
                    </div>
                </section>

                <section className="about-belief">
                    <span className="eyebrow">Our belief</span>
                    <p>At HoldOn 2Yo Dream, we believe that no dream should be carried alone. Our Mentorship Programme brings mentors and mentees together in a structured, supported relationship built on trust, curiosity and care. Whether you want to share your experience or are looking for guidance on your next step, there is a place for you here.</p>
                </section>

                <section className="about-mentoring section-pad">
                    <div className="about-mentoring-copy">
                        <span className="eyebrow">Growing together</span>
                        <h2>What is mentoring?</h2>
                        <p>Mentoring is a sustained, one-on-one relationship in which a more experienced person invests their time, knowledge and perspective to support the personal and professional growth of another. It goes beyond advice-giving. A good mentor listens, challenges, encourages and shares lessons learned, while a good mentee brings curiosity, openness and clear goals.</p>
                    </div>
                    <figure className="about-photo about-mentoring-photo">
                        <img src={aboutUS} alt="Colleagues sharing ideas around a table" loading="lazy" />
                    </figure>
                </section>

                <section className="about-offers section-pad">
                    <article className="about-offer-card">
                        <span className="eyebrow">The difference it makes</span>
                        <h2>Why we offer it</h2>
                        <p>Our programme is designed to set both mentors and mentees up for success. It helps us to:</p>
                        <ul>
                            <li>Build confidence, networks and leadership capability across our community</li>
                            <li>Share knowledge and experience between generations, backgrounds and regions</li>
                            <li>Strengthen a culture of encouragement, where people show up for one another</li>
                            <li>Support personal dreams, career aspirations and talent growth</li>
                        </ul>
                    </article>
                    <article className="about-offer-card about-offer-card-blue">
                        <span className="eyebrow">Here to support you</span>
                        <h2>What the programme offers</h2>
                        <ul>
                            <li>A structured matching process</li>
                            <li>Training for both mentors and mentees</li>
                            <li>Practical toolkits and guides</li>
                            <li>Curated masterclasses</li>
                            <li>Ongoing support from the HoldOn 2Yo Dream team</li>
                        </ul>
                    </article>
                </section>

                <section className="about-audience section-pad">
                    <div className="about-audience-heading">
                        <span className="eyebrow">Find your place</span>
                        <h2>Who is it for?</h2>
                        <p>We are looking for 100 mentees (70 women and 30 men) and 100 mentors (70 women and 30 men) to take part in the programme. Each mentor is matched with one mentee.</p>
                    </div>
                    <figure className="about-photo about-community-photo">
                        <img src={aboutPhotos.community} alt="A group of friends and colleagues spending time together outdoors" loading="lazy" />
                    </figure>
                    <ul className="about-audience-list">
                        <li><strong>Mentees</strong><span>Individuals under the age of 40 who want guidance and support to reach their goals. Mentees share their three goals and the kind of support they are looking for.</span></li>
                        <li><strong>Mentors</strong><span> Working professionals with more than 5 years of working experience. There is no age limit, as long as you are prepared to join the programme and make time to mentor a young person. Mentors share their area of interest and qualifications so that we can match them with the right mentee.</span></li>
                    </ul>
                </section>
            </main>
            <Footer />
        </div>
    );
}

export default AboutUs;
