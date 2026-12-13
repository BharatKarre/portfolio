import { ArrowUpRight, Database } from "lucide-react";
import type { Project } from "../models/project";

interface ProjectsProps {
    projects: Project[];
    loading: boolean;
    error: string | null;
}

export function Projects({ projects, loading, error }: ProjectsProps) {
    const featuredProjects = projects.filter((project) => project.isFeatured);

    return (
        <section id="projects" className="section">
            <div className="section-heading">
                <p className="eyebrow">04 / FEATURED WORK</p>
                <h2>Projects I've <span>built.</span></h2>
            </div>

            <div className="projects-grid">
                {loading ? (
                    <p role="status">Loading projects...</p>
                ) : error ? (
                    <p role="alert">Unable to load projects.</p>
                ) : featuredProjects.length === 0 ? (
                    <p>No featured projects available.</p>
                ) : (
                    featuredProjects.map((project, index) => (
                        <article className="project-card" key={project.id}>
                            <div className="project-number">
                                {String(index + 1).padStart(2, "0")}
                            </div>

                            {project.imageUrl ? (
                                <img
                                    className="project-preview"
                                    src={project.imageUrl}
                                    alt={`${project.title} preview`}
                                    loading="lazy"
                                />
                            ) : (
                                <Database size={30} />
                            )}

                            <h3>{project.title}</h3>
                            <p>{project.description}</p>

                            <div className="tech-tags">
                                {project.technologies.map((tech) => (
                                    <span key={tech}>{tech}</span>
                                ))}
                            </div>

                            <div className="project-links">
                                {project.gitHubUrl && (
                                    <a
                                        href={project.gitHubUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="project-link"
                                    >
                                        Source Code <ArrowUpRight size={18} />
                                    </a>
                                )}
                                {project.liveDemoUrl && (
                                    <a
                                        href={project.liveDemoUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="project-link"
                                    >
                                        Live Demo <ArrowUpRight size={18} />
                                    </a>
                                )}
                            </div>
                        </article>
                    ))
                )}
            </div>
        </section>
    );
}