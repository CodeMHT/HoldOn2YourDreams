import Navbar from "./Navbar";
import Footer from "./Footer";

function Resources() {
    const resourceGroups = [
        { title: "For mentors", items: ["Mentor guide: your role, the mentoring process and tips for effective sessions", "Conversation starter and powerful questions guide", "Session planning template", "Mentor training recording and slides"] },
        { title: "For mentees", items: ["Mentee guide: how to prepare for and get the most from mentoring", "Personal goal-setting template", "Reflection journal or mentorship passport", "Mentee training recording and slides"] },
        { title: "For everyone", items: ["Mentoring agreement template (goals, meeting frequency, confidentiality, ground rules)", "Masterclass schedule and recordings", "Online learning modules", "Programme feedback form"] },
    ];
    return (
        <div className="site-shell">
            <Navbar />
            <main className="resources-page">
                <section className="resources-hero">
                    <div className="resources-hero-content">
                        <h1>Resources</h1>
                    </div>
                </section>
                <section className="resources-section section-pad">
                    <header className="resources-heading">
                        <h2>Tools for your<br /><em>mentoring journey.</em></h2>
                    </header>
                    <div className="resources-groups">
                        {resourceGroups.map(group => (
                            <section className="resources-group" key={group.title}>
                                <h3>{group.title}</h3>
                                <ul>{group.items.map(item => (
                                    <li key={item}><span>{item}</span><span className="resource-pending">Link coming soon</span></li>
                                ))}</ul>
                            </section>
                        ))}
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    )
}

export default Resources;
