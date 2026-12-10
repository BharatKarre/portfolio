
import { apiRequest } from "./api";
import type { Experience } from "../models/experience";

export async function getExperiences(): Promise<Experience[]> {
  return apiRequest<Experience[]>("/api/experience");
}
