import { NextResponse } from "next/server";

const MOCK_ACCOUNT = {
  name: "Berson Ouyang",
  handle: "agentlink.ai/@berson",
  email: "you@example.com",
  timezone: "Asia/Shanghai (GMT+8)",
  joined: "May 2026",
  plan: "Free" as const,
  billing: { hasPaymentMethod: false },
  security: {
    passwordSet: false,
    twoFactorEnabled: false,
    activeSessions: 1
  }
};

export async function GET() {
  return NextResponse.json(MOCK_ACCOUNT);
}
