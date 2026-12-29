import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "./App.css";
import { Link } from "react-router-dom";

const steps = [
    ["01", "Register/Apply", "Mentors register and share their area of interest and qualifications. Mentees apply and share their three goals and the kind of support they are looking for.", "Mentors/Mentees"],
    ["02", "Approval and Matching", "Applications are reviewed and each mentor is matched with one mentee. We match each mentor's area of interest and qualifications with each mentee's three goals and support needs. If we receive more than 100 mentor or 100 mentee applications, we will review them and revert to applicants.", "HoldOn 2Yo Dream Team"],
    ["03", "Training and Launch", "Mentors and mentees attend training sessions both online and face to face where possible, and the programme launch, which set expectations and introduce the toolkits.", "All Participants"],
    ["04", "Set Objectives", "Each pair meets to build rapport, agree development goals, measures of success and how they will work together.", "Mentor and mentee"],
    ["05", "Ongoing Mentoring", "Regular sessions focused on the agreed goals, supported by the toolkits, masterclasses and check-ins. [Confirm frequency, for example one session per month.]", "Mentor and mentee, with support from the HoldOn 2Yo Dream team"],
    ["06", "Review and Close-out", "Progress is reviewed against objectives, key learnings feed into the mentee's personal development plan, and the programme closes with a celebration of achievements.", "Mentor and mentee, with support from the HoldOn 2Yo Dream team"],
];

const mentorGuides = [
    { title: "Who should be a mentor?", items: ["Professionals who are currently working and have more than 5 years of working experience", "People who are willing to listen, share honestly and commit time to the relationship", "There is no age limit for mentors. What matters is that you are prepared to join the programme and make time to mentor a young person", "Mentors must indicate their area of interest and share their qualifications so that we can match them with the right mentee. Each mentor is allocated one mentee"] },
    { title: "What you gain?", items: ["The opportunity to give back and shape future leaders in our community", "The satisfaction of helping someone else grow", "A chance to reflect on your own journey and leadership practice", "Fresh perspectives and new skills through interaction with people from different backgrounds", "Networking with other mentors in the programme"] },
    { title: "What we ask of you", items: ["Attend the mentor training and programme launch", "Mentor one mentee and meet them bi-monthly for the update, however, be available as and when your mentee needs some guidance and support, this should be through consultation with each other, for the duration of the programme. The quarterly meeting should be 1 hour, however any other time you meet, you all can agree on the time", "Agree goals and ground rules with your mentee at the start", "Keep conversations confidential, respectful and supportive", "Share your experience, ask good questions and encourage your mentee to find their own answers", "Take part in check-ins, reviews and the close-out session"] },
    { title: "Support you'll receive", items: ["Structured mentor training", "Practical toolkits and guides, including conversation prompts and session templates", "Access to curated masterclasses", "Ongoing support from the HoldOn 2Yo Dream team"] },
    {
        title: "How to register?", items: [<>Complete the mentor registration form, indicating your area of interest and sharing your qualifications.{" "} <Link to="/Reg">Click Here</Link> </>, "Receive confirmation and the details of your mentee, who is matched to you based on your area of interest and qualifications.", "Attend mentor training and the programme launch."]
    },
];

const menteeGuides = [
    { title: "Who should apply?", items: ["Women and men under the age of 40 who are motivated to grow and are open to feedback", "Those with a clear area they want to develop, such as leadership, career direction, confidence, visibility or a new skill", "Those who are ready to share their three goals and the kind of support they are looking for"] },
    { title: "What you gain?", items: ["Guidance from an experienced mentor", "Career advice and development planning support", "Greater confidence and clarity about your goals", "A wider network and exposure to different careers and industries", "A safe space to test ideas and work through challenges", "A better understanding of the world of work and what it takes to succeed"] },
    { title: "Expectations of you", items: ["Attend the mentee training and programme launch", "Come to every session prepared, with topics and goals to discuss", "Own your development: set goals, follow through on actions and share progress", "Be open, honest and respectful of your mentor's time", "Keep conversations confidential", "Take part in reviews and complete the programme feedback"] },
    { title: "How to Apply?", items: ["Think about your top three goals and the kind of support you are looking for from a mentor.", <>Complete the mentee application form, stating your three goals and the kind of support you are looking for..{" "} <Link to="/Reg">Click Here</Link> </>, "Await confirmation of your match.", "Attend mentee training and the programme launch."] },
];

const timeline = [
    ["15 Jan 2027", "Applications open"],
    ["15 Feb 2027", "Applications close"],
    ["TBC", "Review of Applications and Structured Matching of pairs"],
    ["March Yearly", "Mentor and mentee training, programme launch"],
    ["March - November", "Mentoring sessions"],
    ["TBC", "Mid-programme review"],
    ["November", "Final review, feedback and celebration of achievements"],
];

const confirmations = [
    ["Key dates", "Confirmed: registration and applications are open from 15 January to 15 February 2026. The programme runs from March to November every year. Still to confirm: matching, programme launch, mid-programme review and close-out dates, and whether registration also opens from 15 January to 15 February every year", "Hold_On 2YOO Dream programme lead"],
    ["Eligibility", "Confirmed: 100 mentees and 100 mentors. If more applications are received, they will be reviewed and applicants will be informed of the outcome. Still to confirm: whether the 70 women and 30 men split is a target or a firm quota, the criteria and timeline for reviewing applications, minimum age for mentees, location, consent requirements", "Hold_On 2YOO Dream programme lead"],
    ["Time commitment", "Session frequency and length, training time, masterclass expectations", "Programme design documents"],
    ["Forms and links", "Mentor registration, mentee application, feedback form, resource links", "Programme owner and website administrator"],
    ["Previous results", "Number of pairs, completion rate, satisfaction scores, participant testimonials and photos (if there has been a previous cohort)", "Previous programme report"],
    ["Matching and governance", "Who approves matches, re-matching process, how concerns are escalated", "Hold_On 2YOO Dream programme lead"],
    ["Confidentiality and conduct", "Approved confidentiality wording, code of conduct and safeguarding policy (especially if mentees are under 18)", "Hold_On 2YOO Dream board or management, legal adviser"],
    ["Contact details", "Programme mailbox, coordinator name and number", "Hold_On 2YOO Dream programme lead"],
    ["Branding and design", "Hold_On 2YOO Dream logo and brand colours, imagery, programme tagline, accessibility requirements", "Hold_On 2YOO Dream brand owner or designer"],
    ["Sign-off", "Approvers for the content, including the founder or director and the programme lead", "You"],
];

const roles = [
    ["Mentor", "Guides, listens and shares experience. Helps the mentee set goals, reflect and build confidence. Models the values of HoldOn 2Yo Dream, keeps conversations confidential and gives honest, constructive feedback."],
    ["Mentee", "Owns their development. Sets goals, prepares for sessions, acts on feedback and keeps the mentor updated on progress."],
    ["Programme Coordinator", "First point of contact for participants. Keeps pairs on track, helps organise sessions and check-ins, and shares updates and resources."],
    ["HoldOn 2Yo Dream Team", "Oversees the programme. Manages matching, training, toolkits and masterclasses, monitors progress and resolves any concerns."],
];

function GuideCards({ title, description, guides, className }) {
    return (
        <section className={`how-guides section-pad ${className}`}>
            <header className="how-section-heading">
                <span className="eyebrow">A guide for your journey</span>
                <h2>{title}</h2>
                <p>{description}</p>
            </header>
            <div className="how-guide-grid">
                {guides.map((guide, index) => (
                    <article className="how-guide-card" key={guide.title}>
                        <span className="how-guide-index">{String(index + 1).padStart(2, "0")}</span>
                        <h3>{guide.title}</h3>
                        <ul>{guide.items.map(item => <li key={item}>{item}</li>)}</ul>
                    </article>
                ))}
            </div>
        </section>
    );
}

function HowItWorks() {
    return (
        <div className="site-shell">
            <Navbar />
            <main className="how-page">
                <section className="how-hero">
                    <h1>How it <em>works.</em></h1>
                </section>

                <section className="how-process section-pad">
                    <header className="how-section-heading">
                        <span className="eyebrow">The programme journey</span>
                        <h2>Six steps, one shared journey</h2>
                        <p>Here’s what to expect from applying through to celebrating your progress.</p>
                    </header>
                    <div className="how-table-wrap">
                        <table className="how-table">
                            <thead><tr><th scope="col">Steps</th><th scope="col">What happens</th><th scope="col">Who is involved</th></tr></thead>
                            <tbody>{steps.map(([number, title, detail, people]) => (
                                <tr key={number}>
                                    <th scope="row"><span>{number}</span>{title}</th>
                                    <td>{detail}</td>
                                    <td>{people}</td>
                                </tr>
                            ))}</tbody>
                        </table>
                    </div>
                </section>

                <GuideCards title="For Mentors" description="Your knowledge and experience can help others hold on to their dreams and reach their goals. As a mentor, you will make a lasting impact on someone's journey while growing you own." guides={mentorGuides} className="how-mentors" />
                <GuideCards title="For Mentees" description="The programme gives you a trusted partner who has walked a similar road. Your mentor will listen, challenge your thinking and help you plan your next steps, while you drive the agenda." guides={menteeGuides} className="how-mentees" />

                <section className="how-roles section-pad">
                    <header className="how-section-heading">
                        <span className="eyebrow">Working together</span>
                        <h2>Roles and Responsibilities</h2>
                        <p>Everyone helps create a respectful and encouraging programme.</p>
                    </header>
                    <div className="how-role-grid">{roles.map(([title, detail], index) => (
                        <article className="how-role-card" key={title}>
                            <span className="how-guide-index">0{index + 1}</span>
                            <h3>{title}</h3>
                            <p>{detail}</p>
                        </article>
                    ))}</div>
                </section>

                <section className="how-timeline section-pad">
                    <header className="how-section-heading">
                        <span className="eyebrow">Mark the milestones</span>
                        <h2>Programme timeline</h2>
                    </header>
                    <ol className="how-timeline-list">{timeline.map(([date, title]) => (
                        <li key={date}>
                            <span className="how-timeline-dot" aria-hidden="true"></span>
                            <span className="how-timeline-date">{date}</span>
                            <h3>{title}</h3>
                        </li>
                    ))}</ol>
                </section>

                <section className="how-confirmations section-pad">
                    <header className="how-section-heading">
                        <span className="eyebrow">Programme planning</span>
                        <h2>14. Information You Still Need to Confirm</h2>
                    </header>
                    <div className="how-table-wrap">
                        <table className="how-table how-confirmation-table">
                            <thead><tr><th scope="col">Item</th><th scope="col">What you need</th><th scope="col">Likely source</th></tr></thead>
                            <tbody>{confirmations.map(([item, need, source]) => (
                                <tr key={item}><th scope="row">{item}</th><td>{need}</td><td>{source}</td></tr>
                            ))}</tbody>
                        </table>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}

export default HowItWorks;
