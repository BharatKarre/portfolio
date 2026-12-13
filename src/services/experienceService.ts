
import { apiRequest } from "./api";
import type { Experience } from "../models/experience";
import { parseExperiences } from "./responseValidation";

export async function getExperiences(): Promise<Experience[]> {
  return parseExperiences(await apiRequest("/api/experience"));
}
