import { ArrowUpRight, Mail } from "lucide-react";
import type { Profile } from "../models/profile";
import type { Skill } from "../models/skill";
import { formatExperienceYears } from "../utils/experienceDuration";

interface HeroProps {
    profile: Profile;
    skills: Skill[];
    experienceYears: number;
    experienceLoading: boolean;
    experienceError: string | null;
    onNavigate: (section: string) => void;
}

export function Hero({
    profile,
    skills,
    experienceYears,
    experienceLoading,
    experienceError,
    onNavigate,
}: HeroProps) {
    const skillLines = skills
        .slice(0, 5)
        .map((skill) => `        ${JSON.stringify(skill.name)}`)
        .join(",\n");

    return (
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
                        onClick={() => onNavigate("projects")}
                    >
                        Explore My Work <ArrowUpRight size={18} />
                    </button>

                    <a href="#contact" className="secondary-btn">
                        Contact Me <Mail size={17} />
                    </a>
                    {profile.resumeUrl && (
                        <a
                            href={profile.resumeUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="secondary-btn"
                        >
                            View Resume <ArrowUpRight size={17} />
                        </a>
                    )}
                </div>

                {(profile.gitHubUrl || profile.linkedInUrl) && (
                    <div className="social-links">
                        {profile.gitHubUrl && (
                        <a href={profile.gitHubUrl} target="_blank" rel="noreferrer">
                            GitHub
                        </a>
                        )}
                        {profile.linkedInUrl && (
                        <a href={profile.linkedInUrl} target="_blank" rel="noreferrer">
                            LinkedIn
                        </a>
                        )}
                    </div>
                )}
            </div>

            <div className="hero-card">
                <div className="code-card">
                    <div className="code-header">
                        <span>developer.cs</span>
                        <span>● ● ●</span>
                    </div>
                    <pre>
                        <code>{`public class Developer
{
    public string Role =>
        ${JSON.stringify(profile.professionalTitle)};

    public string[] Skills =>
    [
${skillLines}
    ];

    public string Mindset =>
        "Always Learning";
}`}</code>
                    </pre>
                </div>
                <div className="experience-card">
                    <strong>
                        {experienceLoading || experienceError
                            ? "—"
                            : formatExperienceYears(experienceYears)}
                    </strong>
                    <span>Years of experience</span>
                </div>
            </div>
        </section>
    );
}