import "server-only";

const API_URL = process.env.API_URL ?? "http://127.0.0.1:3000/api/v1";

type Envelope<T> = { data: T; error: null } | { data: null; error: { code: string; message: string } };

export async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}/macro/terminal/USA${path}`, { cache: "no-store", ...init });
  const { data, error } = (await response.json()) as Envelope<T>;

  if (error) {
    throw new Error(error.message);
  }

  return data as T;
}
