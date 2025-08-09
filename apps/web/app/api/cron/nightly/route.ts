
import { NextResponse } from "next/server";
export async function GET() {
  // TODO: sync Notion/Sheets; refresh analytics
  return NextResponse.json({ ok: true });
}
