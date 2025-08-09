
import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  title: z.string(),
  topic: z.string().optional(),
  style: z.enum(["curiosity","shock","benefit","contrarian"]).optional()
});

export async function POST(req: Request) {
  const input = schema.parse(await req.json());
  const options = [
    "WHAT HAPPENED?!",
    "I TRIED IT",
    "SAVE 5 HOURS",
    "DON'T DO THIS"
  ];
  return NextResponse.json({ options, style: input.style ?? "curiosity" });
}
