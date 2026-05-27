import type { Conversation } from "@/lib/types";

const API_BASE = "/api";

async function safeJson<T>(res: Response): Promise<T> {
  if (!res.ok) {
    throw new Error(`API ${res.url} failed: ${res.status}`);
  }
  return (await res.json()) as T;
}

export async function fetchConversations(): Promise<Conversation[]> {
  const res = await fetch(`${API_BASE}/conversations`, { cache: "no-store" });
  return safeJson<Conversation[]>(res);
}
