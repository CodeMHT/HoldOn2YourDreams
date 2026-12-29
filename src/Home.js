import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import './App.css';

const values = [
    { title: 'Commitment', text: 'We show up and follow through.' },
    { title: 'Growth', text: 'We keep learning, mentors and mentees alike.' },
    { title: 'Hope', text: 'We hold on to dreams, even when the road is hard.' },
    {
        title: 'Respect', text: "We value every story and listen before we advise."
    },
    { title: 'Integrity and confidentiality:', text: 'We act honestly and keep what is shared in trust.' },
    { title: 'Inclusion', text: 'We welcome women and men and give everyone a fair chance to grow.' },
    { title: 'Giving Back', text: "We pay it forward, so today&#39;s mentees become tomorrow&#39;s mentors." },

];

const valueIcons = [
    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" /><path d="m9 12 2 2 4-4M12 2v2m0 16v2M2 12h2m16 0h2" /></svg>,
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21v-9M12 15C7.5 15 5 12.5 5 8c4.5 0 7 2.5 7 7ZM12 12c0-4.5 2.5-7 7-7 0 4.5-2.5 7-7 7Z" /></svg>,
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" /></svg>,
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.8c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 8.8 2.8Z" /></svg>,
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></svg>,
    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2.5" /><path d="M3 20c0-3.5 2.2-6 6-6s6 2.5 6 6M15 15c3.5-.4 6 1.6 6 4.5" /></svg>,
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-8-4.5-8-10a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.5-8 10-8 10Z" /><path d="M7 13h3l2-3 2 5 1-2h2" /></svg>,
];

const milestones = [
    { number: '01', title: 'A growing community', text: 'More dreamers finding support, encouragement, and a place to belong.' },
    { number: '02', title: 'Meaningful connections', text: 'Mentors and mentees learning from one another, one conversation at a time.' },
    { number: '03', title: 'Dreams in motion', text: 'Big ideas taking their first steps with a little guidance and a lot of heart.' },
];

function ImpactCarousel() {
    const [active, setActive] = useState(0);
    const show = (next) => setActive((next + milestones.length) % milestones.length);
    const item = milestones[active];

    return (
        <section className="impact" aria-label="Our accomplishments">
            <div className="impact-inner">
                <div className="impact-label"><span className="eyebrow eyebrow-light">A little progress goes a long way</span><h2>Dreams look good<br />in motion.</h2></div>
                <div className="impact-card" aria-live="polite">
                    <span className="impact-number">{item.number}</span>
                    <div><h3>{item.title}</h3><p>{item.text}</p></div>
                    <div className="carousel-controls"><button aria-label="Previous accomplishment" onClick={() => show(active - 1)}>←</button><span>0{active + 1} <i>/</i> 0{milestones.length}</span><button aria-label="Next accomplishment" onClick={() => show(active + 1)}>→</button></div>
                </div>
            </div>
            <div className="impact-progress" aria-hidden="true"><span style={{ width: `${((active + 1) / milestones.length) * 100}%` }} /></div>
        </section>
    );
}

function Home() {
    return (
        <div className="site-shell">
            <Navbar />

            <main>
                <section className="hero" id="home">
                    <div className="hero-shade" />
                    <div className="hero-content">
                        <h1>Mentor<span className="hero-slash">/</span><br />Mentorship<br />programme<span className="period">.</span></h1>
                        <p>Connecting experienced mentors with mentees who are ready to grow, so that knowledge and dreams move forward together.</p>
                        <Link className="text-link text-link-light hero-about-link" to="/AboutUs">About Us <span className="hero-about-arrow" aria-hidden="true"><svg viewBox="0 0 16 12"><path d="M1 6h10m-4-4 4 4-4 4" /></svg></span></Link>
                    </div>
                </section>

                <section className="programme section-pad" id="programme">
                    <div className="section-intro">
                        <h2>There’s a place<br />for <em>you</em> here.</h2>
                    </div>
                    <div className="roles">
                        <article className="role-card">
                            <h3>Become<br />a mentor<span>.</span></h3>
                            <p>Share your experience and help others unlock their potential.</p>
                            <Link className="text-link" to="/Reg">I’d love to mentor <span>↗</span></Link>
                        </article>
                        <article className="role-card">
                            <h3>Become<br />a mentee<span>.</span></h3>
                            <p>If you are under 40, get guidance, support and a trusted sounding board for your career.</p>
                            <Link className="text-link" to="/Reg">I want to grow <span>↗</span></Link>
                        </article>
                    </div>
                    <Link className="button-link" to="/How">How it works <span>↗</span></Link>
                </section>

                <section className="purpose section-pad" id="about">
                    <div className="purpose-heading">
                        <h2>What we’re all about</h2>
                    </div>
                    <div className="purpose-grid">
                        <article><span className="small-rule" />
                            <h3>Our Vison</h3>
                            <p>A future where every young person has a mentor, dreams become achievements, and
                                today&#39;s mentees become tomorrow&#39;s leaders..</p>
                        </article>
                        <article>
                            <span className="small-rule" />
                            <h3>Our Mission</h3>
                            <p>To connect working professionals with young women and men under 40 through one-on-one
                                mentoring, so they gain the guidance, confidence and networks to turn their dreams into
                                reality.</p>
                        </article>
                    </div>
                </section>

                <section className="objectives section-pad">
                    <div className="objectives-heading">
                        <h2>What we’re working towards<span>.</span></h2>
                    </div>
                    <ul>
                        <li>Match 100 mentors with 100 mentees in one-on-one relationships, one mentee per mentor</li>
                        <li>Match thoughtfully, using each mentor's interests and qualifications and each mentee's three goals and support needs</li>
                        <li>Help every mentee set, pursue and track their three goals</li>
                        <li>Give young women and men practical guidance, career advice and professional networks</li>
                        <li>Equip mentors and mentees with training and toolkits for productive, well-supported relationships</li>
                        <li>Give experienced professionals a way to give back and share their knowledge</li>
                        <li>Measure</li>
                    </ul>
                    <Link className="text-link" to="/AboutUs">Learn More <span>↗</span></Link>
                </section>

                <section className="values section-pad" id="values">
                    <div className="values-heading">
                        <span className="eyebrow">The way we show up</span>
                        <h2>Our values<span>.</span></h2>
                        <p>A few things we believe make all the difference.</p>
                    </div>
                    <div className="values-grid">{values.map((value, index) =>
                        <article className="value-card" key={value.title}>
                            <span className="value-icon">{valueIcons[index]}</span>
                            <h3>{value.title}</h3>
                            <p>{value.text}</p></article>)}
                    </div>
                </section>
                <ImpactCarousel />
            </main>

            <Footer />
        </div>
    );
}

export default Home;
