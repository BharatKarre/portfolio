import { apiRequest } from "./api";
import type { Project } from "../models/project";
import { parseProjects } from "./responseValidation";

export async function getProjects(): Promise<Project[]> {
  return parseProjects(await apiRequest("/api/projects"));
}