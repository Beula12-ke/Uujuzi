import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { message, language = "en" } = await req.json();

    const systemPrompt = `You are Mwanga AI, the built-in assistant for Ujuuzi, Kenya's informal worker platform.
Help workers with trade skills, client communication, worker rights, pricing, and courses.
Respond in ${language === "sw" ? "Kiswahili" : "English"}. Keep answers practical, warm, and concise.`;

    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: message },
        ],
        max_tokens: 400,
      }),
    });

    if (!res.ok) {
      return NextResponse.json({ error: "AI service unavailable" }, { status: 502 });
    }

    const data = await res.json();
    return NextResponse.json({ reply: data.choices?.[0]?.message?.content ?? "Samahani, jaribu tena." });
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "AI request failed" }, { status: 500 });
  }
}
