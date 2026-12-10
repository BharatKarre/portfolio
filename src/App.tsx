
import {
    Mail,
    ArrowUpRight,
    Code2,
    Database,
    BriefcaseBusiness,
    Menu,
    X
} from "lucide-react";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { portfolio } from "./data/portfolio";
import { useProfile } from "./hooks/useProfile";
import { useSkills } from "./hooks/useSkills";
import { useExperience } from "./hooks/useExperience";
import { useProjects } from "./hooks/useProjects";
import { sendContactMessage } from "./services/contactService";
import type { ContactRequest } from "./models/contact";
import "./App.css";

function App() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [contactForm, setContactForm] = useState<ContactRequest>({
        name: "",
        email: "",
        subject: "",
        message: "",
    });
    const [contactSubmitting, setContactSubmitting] = useState(false);
    const [contactStatus, setContactStatus] = useState("");
    const [contactError, setContactError] = useState("");
    const { profile, loading, error } = useProfile();
    const { skills, loading: skillsLoading, error: skillsError } = useSkills();
    const { experiences, loading: experienceLoading, error: experienceError } = useExperience();
    const { projects, loading: projectsLoading, error: projectsError } = useProjects();

    if (loading) {
        return <p role="status">Loading profile...</p>;
    }

    if (error || !profile) {
        return <p role="alert">Unable to load profile information.</p>;
    }

    const navigation = [
        "About",
        "Skills",
        "Experience",
        "Projects",
        "Contact"
    ];

    const scrollTo = (section: string) => {
        document.getElementById(section.toLowerCase())?.scrollIntoView({
            behavior: "smooth"
        });
        setMenuOpen(false);
    };

    function handleContactChange(
        event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) {
        const { name, value } = event.target;

        setContactForm((previous) => ({
            ...previous,
            [name]: value,
        }));
    }

    async function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setContactStatus("");
        setContactError("");

        const request: ContactRequest = {
            name: contactForm.name.trim(),
            email: contactForm.email.trim(),
            subject: contactForm.subject.trim(),
            message: contactForm.message.trim(),
        };

        if (
            !request.name ||
            !request.email ||
            !request.subject ||
            !request.message
        ) {
            setContactError("Please complete all fields.");
            return;
        }

        setContactSubmitting(true);

        try {
            const response = await sendContactMessage(request);

            setContactStatus(
                response.message || "Your message was sent successfully."
            );
            setContactForm({
                name: "",
                email: "",
                subject: "",
                message: "",
            });
        } catch (error) {
            const errorMessage =
                error instanceof Error ? error.message : "Something went wrong.";

            if (errorMessage.includes("(429)")) {
                setContactError(
                    "Too many messages have been submitted. Please try again later."
                );
            } else if (errorMessage.includes("(400)")) {
                setContactError(
                    "Please check your details and try submitting again."
                );
            } else {
                setContactError(
                    "Unable to send your message. Please try again later."
                );
            }
        } finally {
            setContactSubmitting(false);
        }
    }

    return (
        <>
            <header className="navbar">
                <a href="#home" className="logo">
                    DEV<span>.</span>PORTFOLIO
                </a>

                <button
                    className="menu-toggle"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? <X /> : <Menu />}
                </button>

                <nav className={menuOpen ? "nav-links open" : "nav-links"}>
                    {navigation.map((item) => (
                        <button key={item} onClick={() => scrollTo(item)}>
                            {item}
                        </button>
                    ))}
                </nav>

                <a href="#contact" className="nav-cta">
                    Let's Talk <ArrowUpRight size={16} />
                </a>
            </header>

            <main>
                {/* HERO */}
                <section id="home" className="hero section">
                    <div className="hero-content">
                        <div className="availability">
                            <span className="status-dot" />
                            SOFTWARE DEVELOPER
                        </div>

                        <p className="eyebrow">HELLO, I'M</p>

                        <h1>{profile.fullName}</h1>
                        <h2>{profile.professionalTitle}</h2>

                        <p className="hero-description">
                            {profile.shortIntroduction}
                        </p>

                        <div className="hero-actions">
                            <button
                                className="primary-btn"
                                onClick={() => scrollTo("projects")}
                            >
                                Explore My Work <ArrowUpRight size={18} />
                            </button>

                            <a href="#contact" className="secondary-btn">
                                Contact Me <Mail size={17} />
                            </a>
                        </div>

                        <div className="social-links">
                            <a href={profile.gitHubUrl} target="_blank" rel="noreferrer">
                                GitHub
                            </a>
                            <a href={profile.linkedInUrl} target="_blank" rel="noreferrer">
                                LinkedIn
                            </a>
                        </div>
                    </div>

                    <div className="hero-card">
                        <div className="code-card">
                            <div className="code-header">
                                <span>developer.cs</span>
                                <span>● ● ●</span>
                            </div>
                            <pre>
                                <code>
                                    {`public class Developer
{
    public string Role =>
        "Software Engineer";

    public string[] Skills =>
    [
        "C#",
        ".NET",
        "ASP.NET Core",
        "MongoDB",
        "React",
        "Oracle"
    ];

    public string Mindset =>
        "Always Learning";
}`}
                                </code>
                            </pre>
                        </div>
                        <div className="experience-card">
                            <strong>{portfolio.experience}</strong>
                            <span>Years of experience</span>
                        </div>
                    </div>
                </section>

                {/* ABOUT */}
                <section id="about" className="section">
                    <div className="section-heading">
                        <p className="eyebrow">01 / ABOUT ME</p>
                        <h2>Turning ideas into <span>solutions.</span></h2>
                    </div>

                    <div className="about-content">
                        <p>{profile.about}</p>

                        <div className="stats">
                            <div>
                                <strong>5+</strong>
                                <span>Years Experience</span>
                            </div>
                            <div>
                                <strong>C#</strong>
                                <span>Core Expertise</span>
                            </div>
                            <div>
                                <strong>API</strong>
                                <span>Backend Development</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SKILLS */}
                <section id="skills" className="section">
                    <div className="section-heading">
                        <p className="eyebrow">02 / TECHNICAL SKILLS</p>
                        <h2>My technical <span>toolkit.</span></h2>
                    </div>

                    <div className="skills-grid">
                        {
                        skillsLoading ? (
                        <p>Loading skills...</p>
                        ) : skillsError ? (
                        <p>Unable to load skills.</p>
                        ) : skills.length === 0 ? (
                        <p>No skills are available.</p>
                        ) : (
                        skills.map((skill) => (
                            <div className="skill-card" key={skill.id}>
                                <Code2 size={20} />
                                <div>
                                    <strong>{skill.name}</strong>
                                    <span>{skill.category}</span>
                                    {/* <span>{skill.proficiencyLevel}%</span> */}
                                </div>
                                <div className="skill-progress">
                                    <div
                                        className="skill-progress-bar"
                                        style={{
                                            width: `${Math.min(
                                                100,
                                                Math.max(0, skill.proficiencyLevel)
                                            )}%`
                                        }}
                                    />
                                </div>
                            </div>
                        ))
                        )}
                    </div>
                </section>

                {/* EXPERIENCE */}
                <section id="experience" className="section">
                    <div className="section-heading">
                        <p className="eyebrow">03 / EXPERIENCE</p>
                        <h2>My professional <span>journey.</span></h2>
                    </div>

                    <div className="timeline">
                        {
                        experienceLoading ? (
                        <p>Loading experience...</p>
                        ) : experienceError ? (
                        <p>Unable to load experience.</p>
                        ) : experiences.length === 0 ? (
                        <p>No experience records available.</p>
                        ) : (
                        experiences.map((job) => (
                            <article className="timeline-card" key={job.id}>
                                <BriefcaseBusiness size={24} />
                                <div>
                                    <h3>{job.jobTitle}</h3>
                                    <h4>{job.companyName}</h4>
                                    <span className="timeline-date">{new Date(job.startDate).toLocaleDateString(
                                            "en-US",
                                            { month: "short", year: "numeric" }
                                            )}
                                            {" – "}
                                            {job.isCurrentRole || !job.endDate
                                            ? "Present"
                                            : new Date(job.endDate).toLocaleDateString(
                                                "en-US",
                                                { month: "short", year: "numeric" }
                                                )}</span>
                                    <p>{job.description}</p>
                                    <ul className="timeline-responsibilities">
                                        {job.responsibilities.map((responsibility, index) => (
                                        <li key={`${job.id}-${index}`}>
                                            {responsibility}
                                        </li>
                                        ))}
                                    </ul>
                                </div>
                            </article>
                        ))
                        )}
                    </div>
                </section>

                {/* PROJECTS */}
                <section id="projects" className="section">
                    <div className="section-heading">
                        <p className="eyebrow">04 / FEATURED WORK</p>
                        <h2>Projects I've <span>built.</span></h2>
                    </div>

                    <div className="projects-grid">
                        {
                        projectsLoading ? (
                        <p>Loading projects...</p>
                        ) : projectsError ? (
                        <p>Unable to load projects.</p>
                        ) : projects.length === 0 ? (
                        <p>No featured projects available.</p>
                        ) : (
                        projects.map((project, index) => (
                            <article className="project-card" key={project.id}>
                                <div className="project-number">
                                    0{index + 1}
                                </div>

                                <Database size={30} />

                                <h3>{project.title}</h3>
                                <p>{project.description}</p>

                                <div className="tech-tags">
                                    {project.technologies.map((tech) => (
                                        <span key={tech}>{tech}</span>
                                    ))}
                                </div>

                                <a
                                    href={project.gitHubUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="project-link"
                                >
                                    View Project <ArrowUpRight size={18} />
                                </a>
                            </article>
                        ))
                        )}
                    </div>
                </section>

                {/* CONTACT */}
                <section id="contact" className="section contact-section">
                    <p className="eyebrow">05 / GET IN TOUCH</p>
                    <h2>Have a project in mind?</h2>
                    <h2><span>Let's connect.</span></h2>

                    <p>
                        Interested in opportunities, collaboration
                        or discussing technology? Feel free to reach out.
                    </p>

                    <form className="contact-form" onSubmit={handleContactSubmit}>
                        <div className="contact-field">
                            <label htmlFor="contact-name">Name</label>
                            <input
                                id="contact-name"
                                name="name"
                                type="text"
                                autoComplete="name"
                                value={contactForm.name}
                                onChange={handleContactChange}
                                required
                            />
                        </div>

                        <div className="contact-field">
                            <label htmlFor="contact-email">Email</label>
                            <input
                                id="contact-email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                value={contactForm.email}
                                onChange={handleContactChange}
                                required
                            />
                        </div>

                        <div className="contact-field contact-field-full">
                            <label htmlFor="contact-subject">Subject</label>
                            <input
                                id="contact-subject"
                                name="subject"
                                type="text"
                                value={contactForm.subject}
                                onChange={handleContactChange}
                                required
                            />
                        </div>

                        <div className="contact-field contact-field-full">
                            <label htmlFor="contact-message">Message</label>
                            <textarea
                                id="contact-message"
                                name="message"
                                rows={5}
                                value={contactForm.message}
                                onChange={handleContactChange}
                                required
                            />
                        </div>

                        {contactStatus && (
                            <p className="contact-feedback contact-success" role="status">
                                {contactStatus}
                            </p>
                        )}
                        {contactError && (
                            <p className="contact-feedback contact-failure" role="alert">
                                {contactError}
                            </p>
                        )}

                        <button
                            className="primary-btn contact-submit"
                            type="submit"
                            disabled={contactSubmitting}
                        >
                            {contactSubmitting ? "Sending..." : "Send Message"}
                            {!contactSubmitting && <Mail size={18} />}
                        </button>
                    </form>

                    <p className="contact-email">{profile.email}</p>
                </section>
            </main>

            <footer className="footer">
                <span>© {new Date().getFullYear()} {profile.fullName}</span>
                <span>Designed & Built with React + TypeScript</span>
            </footer>
        </>
    );
}

export default App;