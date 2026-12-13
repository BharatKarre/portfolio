import { describe, expect, it } from "vitest";
import type { Experience } from "../models/experience";
import { formatExperienceYears, getTotalExperienceYears } from "./experienceDuration";

function createExperience(
    startDate: string,
    endDate: string | null,
    isCurrentRole = false
): Experience {
    return {
        id: `${startDate}-${endDate ?? "current"}`,
        companyName: "Example",
        jobTitle: "Developer",
        employmentType: "Full-time",
        location: "Remote",
        description: "",
        responsibilities: [],
        startDate,
        endDate,
        isCurrentRole,
    };
}

describe("experience duration", () => {
    it("counts overlapping employment periods once", () => {
        const experiences = [
            createExperience("2020-01-01", "2022-01-01"),
            createExperience("2021-01-01", "2023-01-01"),
        ];

        expect(
            getTotalExperienceYears(experiences, new Date("2025-01-01T00:00:00Z"))
        ).toBe(3);
    });

    it("uses today as the end date for current roles", () => {
        const experiences = [createExperience("2022-01-01", null, true)];

        expect(
            getTotalExperienceYears(experiences, new Date("2024-01-01T00:00:00Z"))
        ).toBe(2);
    });

    it("counts five years from May 24, 2021 through December 14, 2026", () => {
        const experiences = [createExperience("2021-05-24", null, true)];

        expect(
            getTotalExperienceYears(experiences, new Date("2026-12-14T00:00:00Z"))
        ).toBe(5);
    });

    it("counts five years across the updated consecutive role history", () => {
        const experiences = [
            createExperience("2021-05-24T00:00:00Z", "2022-03-31T00:00:00Z"),
            createExperience("2022-04-01T00:00:00Z", "2024-03-31T00:00:00Z"),
            createExperience("2024-04-01T00:00:00Z", "2026-03-31T00:00:00Z"),
            createExperience("2026-04-01T00:00:00Z", null, true),
        ];

        expect(
            getTotalExperienceYears(experiences, new Date("2026-12-14T00:00:00Z"))
        ).toBe(5);
    });

    it("formats completed years and experience under one year", () => {
        expect(formatExperienceYears(3)).toBe("3+");
        expect(formatExperienceYears(0)).toBe("<1");
    });
});
