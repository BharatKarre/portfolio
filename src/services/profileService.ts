import { apiRequest } from "./api";
import type { Profile } from "../models/profile";
import { parseProfile } from "./responseValidation";

export async function getProfile(): Promise<Profile> {
  return parseProfile(await apiRequest("/api/profile"));
}
