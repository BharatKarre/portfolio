import { afterEach, describe, expect, it, vi } from "vitest";
import { apiRequest } from "./api";
import {
    parseContactResponse,
    parseExperiences,
    parseProfile,
    parseProjects,
    parseSkills,
} from "./responseValidation";
import { sendContactMessage } from "./contactService";

afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
});

it("rejects unsafe project link protocols", () => {
    expect(() => parseProjects([{
        id: "project-1",
        title: "Portfolio",
        description: "A portfolio site.",
        technologies: ["React"],
        gitHubUrl: "javascript:alert(1)",
        liveDemoUrl: "",
        imageUrl: "",
        isFeatured: true,
    }])).toThrow("projects[0].gitHubUrl must be a valid HTTP or HTTPS URL");
});

describe("API response validation", () => {
    it("accepts a profile with optional links left blank", () => {
        expect(parseProfile({
            fullName: "Sample Developer",
            professionalTitle: "Software Developer",
            shortIntroduction: "Building web applications.",
            about: "A short biography.",
            email: "hello@example.com",
            location: "Remote",
            gitHubUrl: "",
            linkedInUrl: "",
            resumeUrl: "",
        })).toMatchObject({
            fullName: "Sample Developer",
            resumeUrl: "",
        });
    });

    describe("apiRequest", () => {
        it("reports missing configuration when a request is made", async () => {
            vi.stubEnv("VITE_API_BASE_URL", "");

            await expect(apiRequest("/api/profile")).rejects.toThrow(
                "VITE_API_BASE_URL is not configured."
            );
        });

        it("normalizes the base URL and accepts no-content responses", async () => {
            vi.stubEnv("VITE_API_BASE_URL", "https://api.example.test/");
            const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));
            vi.stubGlobal("fetch", fetchMock);

            await expect(apiRequest("/api/contact", { method: "POST" })).resolves.toBeUndefined();
            expect(fetchMock.mock.calls[0][0]).toBe("https://api.example.test/api/contact");
        });

        it("treats a no-content contact response as successful", async () => {
            vi.stubEnv("VITE_API_BASE_URL", "https://api.example.test");
            vi.stubGlobal(
                "fetch",
                vi.fn().mockResolvedValue(new Response(null, { status: 204 }))
            );

            await expect(sendContactMessage({
                name: "Sample",
                email: "hello@example.com",
                subject: "Hello",
                message: "A message.",
            })).resolves.toEqual({ message: "" });
        });
    });

    it("rejects skill entries with fields of the wrong type", () => {
        expect(() => parseSkills([{
            id: "skill-1",
            name: "TypeScript",
            category: "Frontend",
            proficiencyLevel: "advanced",
            displayOrder: 1,
        }])).toThrow("skills[0].proficiencyLevel must be a finite number");
    });

    it("rejects invalid experience dates", () => {
        expect(() => parseExperiences([{
            id: "experience-1",
            companyName: "Example",
            jobTitle: "Developer",
            employmentType: "Full-time",
            location: "Remote",
            description: "Built software.",
            responsibilities: [],
            startDate: "not-a-date",
            endDate: null,
            isCurrentRole: true,
        }])).toThrow("experiences[0].startDate must be a valid date string");
    });

    it("accepts project records with optional links and images left blank", () => {
        expect(parseProjects([{
            id: "project-1",
            title: "Portfolio",
            description: "A portfolio site.",
            technologies: ["React"],
            gitHubUrl: "",
            liveDemoUrl: "",
            imageUrl: "",
            isFeatured: true,
        }])[0].liveDemoUrl).toBe("");
    });

    it("accepts a successful contact response message", () => {
        expect(parseContactResponse({ message: "Message received." })).toEqual({
            message: "Message received.",
        });
    });
});
