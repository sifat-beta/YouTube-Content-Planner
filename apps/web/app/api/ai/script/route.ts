
import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  title: z.string(),
  hook: z.string().optional(),
  style: z.string().optional(),
  duration: z.string().optional()
});

export async function POST(req: Request) {
  const input = schema.parse(await req.json());
  // TODO: call provider in lib/ai
  const md = `## ${input.title}\n\n[OST:] Cold open...\n\n- Hook\n- Sections...\n\n**CTA:** Subscribe!`;
  return NextResponse.json({ contentMd: md, meta: { model: "stub" } });
}
