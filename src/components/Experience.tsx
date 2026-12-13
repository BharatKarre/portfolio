import { BriefcaseBusiness } from "lucide-react";
import type { Experience as ExperienceRecord } from "../models/experience";

interface ExperienceProps {
    experiences: ExperienceRecord[];
    loading: boolean;
    error: string | null;
}

function formatDate(date: string) {
    return new Date(date).toLocaleDateString("en-US", {
        month: "short",
        year: "numeric"
    });
}

export function Experience({ experiences, loading, error }: ExperienceProps) {
    return (
        <section id="experience" className="section">
            <div className="section-heading">
                <p className="eyebrow">03 / EXPERIENCE</p>
                <h2>My professional <span>journey.</span></h2>
            </div>

            <div className="timeline">
                {loading ? (
                    <p role="status">Loading experience...</p>
                ) : error ? (
                    <p role="alert">Unable to load experience.</p>
                ) : experiences.length === 0 ? (
                    <p>No experience records available.</p>
                ) : (
                    experiences.map((job) => (
                        <article className="timeline-card" key={job.id}>
                            <BriefcaseBusiness size={24} />
                            <div>
                                <h3>{job.jobTitle}</h3>
                                <h4>{job.companyName}</h4>
                                <span className="timeline-date">
                                    {formatDate(job.startDate)}
                                    {" – "}
                                    {job.isCurrentRole || !job.endDate
                                        ? "Present"
                                        : formatDate(job.endDate)}
                                </span>
                                <p className="timeline-meta">
                                    {[job.employmentType, job.location].filter(Boolean).join(" · ")}
                                </p>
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
    );
}