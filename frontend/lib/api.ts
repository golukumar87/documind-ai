export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export class ApiConnectionError extends Error {
  constructor(cause?: unknown) {
    super(`Unable to connect to the backend API at ${API_BASE_URL}.`);
    this.name = "ApiConnectionError";
    this.cause = cause;
  }
}

export function isApiConnectionError(error: unknown): error is ApiConnectionError {
  return error instanceof ApiConnectionError;
}

export async function apiFetch(path: string, init?: RequestInit) {
  const url = path.startsWith("http") ? path : `${API_BASE_URL}${path}`;

  try {
    return await fetch(url, init);
  } catch (error) {
    throw new ApiConnectionError(error);
  }
}
