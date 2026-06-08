type JsonRecord = Record<string, unknown>;

/** Safely parse a fetch Response body as JSON; handles empty or invalid bodies. */
export async function parseJsonResponse<T extends JsonRecord = JsonRecord>(
  res: Response
): Promise<{ data: T | null; error: string | null }> {
  const text = await res.text();
  if (!text.trim()) {
    return {
      data: null,
      error: res.ok ? null : `Request failed (${res.status})`,
    };
  }

  try {
    const data = JSON.parse(text) as T;
    if (!res.ok) {
      const message =
        typeof data.error === "string"
          ? data.error
          : typeof data.message === "string"
            ? data.message
            : `Request failed (${res.status})`;
      return { data, error: message };
    }
    return { data, error: null };
  } catch {
    return {
      data: null,
      error: res.ok ? "Invalid response from server." : `Request failed (${res.status})`,
    };
  }
}
