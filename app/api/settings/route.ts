import { NextResponse } from "next/server";
import { MOCK_SETTINGS } from "@/mocks/settings";

export async function GET() {
  return NextResponse.json(MOCK_SETTINGS);
}
