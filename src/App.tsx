import { useEffect, useState } from "react";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { useExperience } from "./hooks/useExperience";
import { useProfile } from "./hooks/useProfile";
import { useProjects } from "./hooks/useProjects";
import { useSkills } from "./hooks/useSkills";
import { getTotalExperienceYears } from "./utils/experienceDuration";
import "./App.css";

function App() {
    const [menuOpen, setMenuOpen] = useState(false);
    const { profile, loading, error } = useProfile();
    const { skills, loading: skillsLoading, error: skillsError } = useSkills();
    const {
        experiences,
        loading: experienceLoading,
        error: experienceError
    } = useExperience();
    const { projects, loading: projectsLoading, error: projectsError } = useProjects();
    const orderedSkills = [...skills].sort(
        (left, right) => left.displayOrder - right.displayOrder
    );

    useEffect(() => {
        if (profile) {
            document.title = `${profile.fullName} Portfolio`;
        }
    }, [profile]);

    const scrollTo = (section: string) => {
        document.getElementById(section.toLowerCase())?.scrollIntoView({
            behavior: "smooth"
        });
        setMenuOpen(false);
    };

    if (loading) {
        return <p role="status">Loading profile...</p>;
    }

    if (error || !profile) {
        return <p role="alert">Unable to load profile information.</p>;
    }

    return (
        <>
            <Navbar
                fullName={profile.fullName}
                menuOpen={menuOpen}
                onMenuToggle={() => setMenuOpen((open) => !open)}
                onNavigate={scrollTo}
            />

            <main>
                <Hero
                    profile={profile}
                    skills={orderedSkills}
                    experienceYears={getTotalExperienceYears(experiences)}
                    experienceLoading={experienceLoading}
                    experienceError={experienceError}
                    onNavigate={scrollTo}
                />
                <About
                    profile={profile}
                    skillsCount={skills.length}
                    skillsLoading={skillsLoading}
                    skillsError={skillsError}
                    projectsCount={projects.filter((project) => project.isFeatured).length}
                    projectsLoading={projectsLoading}
                    projectsError={projectsError}
                />
                <Skills
                    skills={orderedSkills}
                    loading={skillsLoading}
                    error={skillsError}
                />
                <Experience
                    experiences={experiences}
                    loading={experienceLoading}
                    error={experienceError}
                />
                <Projects
                    projects={projects}
                    loading={projectsLoading}
                    error={projectsError}
                />
                <Contact email={profile.email} />
            </main>

            <Footer fullName={profile.fullName} />
        </>
    );
}

export default App;
