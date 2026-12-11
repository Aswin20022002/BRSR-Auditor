import { NextResponse } from "next/server";
import { probe } from "@/lib/server/llm";
import { guard } from "@/lib/server/guard";

export const maxDuration = 60;
export const dynamic = "force-dynamic";

/** Open /api/probe in the browser to see which model names work with your keys. It never shows a key. */
export async function GET(req: Request) {
  const denied = guard(req);
  if (denied) return denied;
  return NextResponse.json(await probe());
}
