import { NextResponse } from "next/server";
import { MOCK_CONVERSATIONS } from "@/mocks/conversations";

// Stub: serves mock data today, will be swapped for a real backend call (DB / RPC).
export async function GET() {
  return NextResponse.json(MOCK_CONVERSATIONS);
}
