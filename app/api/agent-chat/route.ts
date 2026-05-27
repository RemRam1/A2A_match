import { NextResponse } from "next/server";
import { MOCK_AGENT_CHAT, QUICK_ACTIONS } from "@/mocks/agentChat";

export async function GET() {
  return NextResponse.json({ messages: MOCK_AGENT_CHAT, quickActions: QUICK_ACTIONS });
}
