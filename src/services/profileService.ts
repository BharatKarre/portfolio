import { apiRequest } from "./api";
import type { Profile } from "../models/profile";

export async function getProfile(): Promise<Profile> {
  return apiRequest<Profile>("/api/profile");
}
