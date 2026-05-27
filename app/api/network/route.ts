import { NextResponse } from "next/server";
import { MOCK_PEERS, NETWORK_STATS } from "@/mocks/network";

export async function GET() {
  return NextResponse.json({ peers: MOCK_PEERS, stats: NETWORK_STATS });
}
