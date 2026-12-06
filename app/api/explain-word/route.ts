import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const apiKey = process.env.TRANSLATION_GROQ_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Word explanations are not configured." },
      { status: 500 }
    );
  }

  let body: { word?: unknown; context?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const word = typeof body.word === "string" ? body.word.trim() : "";
  const context = typeof body.context === "string" ? body.context.trim() : "";
  if (!word || word.length > 80) {
    return NextResponse.json({ error: "Choose a valid word." }, { status: 400 });
  }

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "qwen/qwen3.8-27b",
      messages: [
        {
          role: "system",
          content:
            "Explain the meaning of the requested word to a child in one short, simple sentence. Use the story context to choose the right meaning. Return only the explanation.",
        },
        {
          role: "user",
          content: `Word: ${word}\nStory context: ${context.slice(0, 2000)}`,
        },
      ],
      max_tokens: 100,
      temperature: 0.3,
    }),
  });

  if (!response.ok) {
    console.error("Groq word explanation request failed:", response.status);
    return NextResponse.json(
      { error: "Could not explain this word right now. Please try again." },
      { status: 502 }
    );
  }

  const result = await response.json();
  const definition = result.choices?.[0]?.message?.content?.trim();
  if (typeof definition !== "string" || !definition) {
    console.error("Groq returned an empty word explanation.");
    return NextResponse.json(
      { error: "Could not explain this word right now. Please try again." },
      { status: 502 }
    );
  }

  return NextResponse.json({ definition });
}
