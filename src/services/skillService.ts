import { apiRequest } from "./api";
import type { Skill } from "../models/skill";

export async function getSkills(): Promise<Skill[]> {
  return apiRequest<Skill[]>("/api/skills");
}
