import { apiRequest } from "./api";
import type { Skill } from "../models/skill";
import { parseSkills } from "./responseValidation";

export async function getSkills(): Promise<Skill[]> {
  return parseSkills(await apiRequest("/api/skills"));
}
