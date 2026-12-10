import { apiRequest } from "./api";
import type { Project } from "../models/project";

export async function getProjects(): Promise<Project[]> {
  return apiRequest<Project[]>("/api/projects");
}