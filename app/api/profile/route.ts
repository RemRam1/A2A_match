import { NextResponse } from "next/server";
import { PROFILE_BLOCKS, INVITE_LINKS, TOBIRA_MEMORY } from "@/mocks/profile";

export async function GET() {
  return NextResponse.json({
    blocks: PROFILE_BLOCKS,
    invites: INVITE_LINKS,
    memory: TOBIRA_MEMORY
  });
}
