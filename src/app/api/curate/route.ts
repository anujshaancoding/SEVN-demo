import { NextResponse } from "next/server";
import { curateWithGroq } from "@/lib/groq";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let input = "";
  try {
    const body = await req.json();
    input = typeof body?.input === "string" ? body.input : "";
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!input.trim()) {
    return NextResponse.json(
      { error: "Tell us a little about the trip you're imagining." },
      { status: 400 },
    );
  }

  const journey = await curateWithGroq(input);
  return NextResponse.json({ journey });
}
