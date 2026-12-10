import { apiRequest } from "./api";
import type {
  ContactRequest,
  ContactResponse
} from "../models/contact";

export async function sendContactMessage(
  contact: ContactRequest
): Promise<ContactResponse> {
  return apiRequest<ContactResponse>("/api/contact", {
    method: "POST",
    body: JSON.stringify(contact),
  });
}