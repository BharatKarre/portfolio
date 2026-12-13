import { apiRequest } from "./api";
import type {
  ContactRequest,
  ContactResponse
} from "../models/contact";
import { parseContactResponse } from "./responseValidation";

export async function sendContactMessage(
  contact: ContactRequest
): Promise<ContactResponse> {
  const response = await apiRequest("/api/contact", {
    method: "POST",
    body: JSON.stringify(contact),
  });

  if (response === undefined) {
    return { message: "" };
  }

  return parseContactResponse(response);
}