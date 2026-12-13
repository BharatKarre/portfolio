
export async function apiRequest(
  endpoint: string,
  options: RequestInit = {}
): Promise<unknown> {
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim().replace(/\/+$/, "");

  if (!apiBaseUrl) {
    throw new Error("VITE_API_BASE_URL is not configured.");
  }

  const response = await fetch(`${apiBaseUrl}${endpoint}`, {
    ...options,
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorBody = await response.text();

    throw new Error(
      `API request failed (${response.status}): ${
        errorBody || response.statusText
      }`
    );
  }

  if (response.status === 204) {
    return undefined;
  }

  return (await response.json()) as unknown;
}
