import { NextResponse } from "next/server";
import { MOCK_METRICS } from "@/mocks/metrics";

export async function GET() {
  return NextResponse.json(MOCK_METRICS);
}
