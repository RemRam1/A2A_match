import { NextResponse } from "next/server";
import { MOCK_GUEST_CARD } from "@/mocks/guestChat";

export async function GET() {
  return NextResponse.json(MOCK_GUEST_CARD);
}
