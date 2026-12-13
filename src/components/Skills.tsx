import { Code2 } from "lucide-react";
import type { Skill } from "../models/skill";

interface SkillsProps {
    skills: Skill[];
    loading: boolean;
    error: string | null;
}

export function Skills({ skills, loading, error }: SkillsProps) {
    return (
        <section id="skills" className="section">
            <div className="section-heading">
                <p className="eyebrow">02 / TECHNICAL SKILLS</p>
                <h2>My technical <span>toolkit.</span></h2>
            </div>

            <div className="skills-grid">
                {loading ? (
                    <p role="status">Loading skills...</p>
                ) : error ? (
                    <p role="alert">Unable to load skills.</p>
                ) : skills.length === 0 ? (
                    <p>No skills are available.</p>
                ) : (
                    skills.map((skill) => (
                        <div className="skill-card" key={skill.id}>
                            <Code2 size={20} />
                            <div>
                                <strong>{skill.name}</strong>
                                <span>{skill.category}</span>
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
    );
}