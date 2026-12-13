import type { Profile } from "../models/profile";

interface AboutProps {
    profile: Profile;
    skillsCount: number;
    skillsLoading: boolean;
    skillsError: string | null;
    projectsCount: number;
    projectsLoading: boolean;
    projectsError: string | null;
}

export function About({
    profile,
    skillsCount,
    skillsLoading,
    skillsError,
    projectsCount,
    projectsLoading,
    projectsError,
}: AboutProps) {
    return (
        <section id="about" className="section">
            <div className="section-heading">
                <p className="eyebrow">01 / ABOUT ME</p>
                <h2>Turning ideas into <span>solutions.</span></h2>
            </div>

            <div className="about-content">
                <p>{profile.about}</p>

                <div className="stats">
                    <div>
                        <strong>{skillsLoading || skillsError ? "—" : skillsCount}</strong>
                        <span>Technical Skills</span>
                    </div>
                    <div>
                        <strong>{projectsLoading || projectsError ? "—" : projectsCount}</strong>
                        <span>Featured Projects</span>
                    </div>
                    <div>
                        <strong>{profile.location || "—"}</strong>
                        <span>Based In</span>
                    </div>
                </div>
            </div>
        </section>
    );
}