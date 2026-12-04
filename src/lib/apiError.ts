import axios from "axios";

export interface ApiError {
  message: string;
  code?: string;
  status?: number;
}

/** Turns any thrown error into a message the user can read, plus the API's error code if it sent one. */
export function parseApiError(error: unknown, fallback = "Something went wrong. Please try again."): ApiError {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return { message: "We could not reach the server. Check your connection and try again." };
    }
    const data = error.response.data as { message?: string | string[]; code?: string } | undefined;
    const raw = data?.message;
    const message = Array.isArray(raw) ? raw.join(" ") : raw;
    return { message: message || fallback, code: data?.code, status: error.response.status };
  }
  return { message: error instanceof Error ? error.message : fallback };
}
