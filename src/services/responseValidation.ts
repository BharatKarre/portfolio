import type { ContactResponse } from "../models/contact";
import type { Experience } from "../models/experience";
import type { Profile } from "../models/profile";
import type { Project } from "../models/project";
import type { Skill } from "../models/skill";

type JsonRecord = Record<string, unknown>;

function invalid(path: string, expected: string): never {
    throw new Error(`Invalid API response: ${path} must be ${expected}.`);
}

function asRecord(value: unknown, path: string): JsonRecord {
    if (typeof value !== "object" || value === null || Array.isArray(value)) {
        return invalid(path, "an object");
    }

    return value as JsonRecord;
}

function stringField(
    record: JsonRecord,
    key: string,
    path: string,
    allowEmpty = false
): string {
    const value = record[key];

    if (
        typeof value !== "string" ||
        (!allowEmpty && !value.trim()) ||
        (allowEmpty && value.length > 0 && !value.trim())
    ) {
        return invalid(`${path}.${key}`, allowEmpty ? "a string" : "a non-empty string");
    }

    return value;
}

function booleanField(record: JsonRecord, key: string, path: string): boolean {
    const value = record[key];

    if (typeof value !== "boolean") {
        return invalid(`${path}.${key}`, "a boolean");
    }

    return value;
}

function numberField(record: JsonRecord, key: string, path: string): number {
    const value = record[key];

    if (typeof value !== "number" || !Number.isFinite(value)) {
        return invalid(`${path}.${key}`, "a finite number");
    }

    return value;
}

function urlField(
    record: JsonRecord,
    key: string,
    path: string,
    allowEmpty = false
): string {
    const value = stringField(record, key, path, allowEmpty);

    if (!value) {
        return value;
    }

    let url: URL;

    try {
        url = new URL(value, "https://portfolio.invalid");
    } catch {
        return invalid(`${path}.${key}`, "a valid HTTP or HTTPS URL");
    }

    if (url.protocol !== "http:" && url.protocol !== "https:") {
        return invalid(`${path}.${key}`, "a valid HTTP or HTTPS URL");
    }

    return value;
}

function stringArrayField(
    record: JsonRecord,
    key: string,
    path: string
): string[] {
    const value = record[key];

    if (
        !Array.isArray(value) ||
        !value.every((item: unknown): item is string => typeof item === "string")
    ) {
        return invalid(`${path}.${key}`, "an array of strings");
    }

    return value;
}

function dateField(record: JsonRecord, key: string, path: string): string {
    const value = stringField(record, key, path);

    if (Number.isNaN(Date.parse(value))) {
        return invalid(`${path}.${key}`, "a valid date string");
    }

    return value;
}

function parseArray<T>(
    value: unknown,
    path: string,
    parseItem: (item: unknown, itemPath: string) => T
): T[] {
    if (!Array.isArray(value)) {
        return invalid(path, "an array");
    }

    return value.map((item, index) => parseItem(item, `${path}[${index}]`));
}

export function parseProfile(value: unknown): Profile {
    const record = asRecord(value, "profile");

    return {
        fullName: stringField(record, "fullName", "profile"),
        professionalTitle: stringField(record, "professionalTitle", "profile"),
        shortIntroduction: stringField(record, "shortIntroduction", "profile", true),
        about: stringField(record, "about", "profile", true),
        email: stringField(record, "email", "profile"),
        location: stringField(record, "location", "profile", true),
        gitHubUrl: urlField(record, "gitHubUrl", "profile", true),
        linkedInUrl: urlField(record, "linkedInUrl", "profile", true),
        resumeUrl: urlField(record, "resumeUrl", "profile", true),
    };
}

function parseSkill(value: unknown, path: string): Skill {
    const record = asRecord(value, path);

    return {
        id: stringField(record, "id", path),
        name: stringField(record, "name", path),
        category: stringField(record, "category", path),
        proficiencyLevel: numberField(record, "proficiencyLevel", path),
        displayOrder: numberField(record, "displayOrder", path),
    };
}

export function parseSkills(value: unknown): Skill[] {
    return parseArray(value, "skills", parseSkill);
}

function parseExperience(value: unknown, path: string): Experience {
    const record = asRecord(value, path);
    const endDate = record.endDate;

    if (endDate !== null && typeof endDate !== "string") {
        return invalid(`${path}.endDate`, "a date string or null");
    }

    if (typeof endDate === "string" && Number.isNaN(Date.parse(endDate))) {
        return invalid(`${path}.endDate`, "a valid date string or null");
    }

    return {
        id: stringField(record, "id", path),
        companyName: stringField(record, "companyName", path),
        jobTitle: stringField(record, "jobTitle", path),
        employmentType: stringField(record, "employmentType", path),
        location: stringField(record, "location", path),
        description: stringField(record, "description", path),
        responsibilities: stringArrayField(record, "responsibilities", path),
        startDate: dateField(record, "startDate", path),
        endDate,
        isCurrentRole: booleanField(record, "isCurrentRole", path),
    };
}

export function parseExperiences(value: unknown): Experience[] {
    return parseArray(value, "experiences", parseExperience);
}

function parseProject(value: unknown, path: string): Project {
    const record = asRecord(value, path);

    return {
        id: stringField(record, "id", path),
        title: stringField(record, "title", path),
        description: stringField(record, "description", path),
        technologies: stringArrayField(record, "technologies", path),
        gitHubUrl: urlField(record, "gitHubUrl", path, true),
        liveDemoUrl: urlField(record, "liveDemoUrl", path, true),
        imageUrl: urlField(record, "imageUrl", path, true),
        isFeatured: booleanField(record, "isFeatured", path),
    };
}

export function parseProjects(value: unknown): Project[] {
    return parseArray(value, "projects", parseProject);
}

export function parseContactResponse(value: unknown): ContactResponse {
    const record = asRecord(value, "contact response");

    return {
        message: stringField(record, "message", "contact response", true),
    };
}
