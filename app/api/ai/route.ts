import { NextResponse } from "next/server";
import { createClient as createServerClient } from "@/lib/supabase/server";

const MAX_CHARS = 600;
const MAX_REQUESTS_PER_HOUR = 20;

export async function POST(req: Request) {
  try {
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Sign in required" }, { status: 401 });

    const { message, language = "en" } = await req.json();
    const text = String(message ?? "").trim();
    if (!text) return NextResponse.json({ error: "message required" }, { status: 400 });
    if (text.length > MAX_CHARS) {
      return NextResponse.json({ error: `Message too long (max ${MAX_CHARS} chars)` }, { status: 400 });
    }

    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { count } = await supabase
      .from("ai_messages")
      .select("*", { count: "exact", head: true })
      .eq("profile_id", user.id)
      .eq("role", "user")
      .gte("created_at", oneHourAgo);

    if ((count ?? 0) >= MAX_REQUESTS_PER_HOUR) {
      return NextResponse.json({ error: "Rate limit reached. Try again in an hour." }, { status: 429 });
    }

    const systemPrompt = `You are Mwanga AI, the built-in assistant for Ujuuzi, Kenya's informal worker platform.
Help workers with trade skills, client communication, worker rights, pricing, and Mwanga courses.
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
          { role: "user", content: text },
        ],
        max_tokens: 400,
      }),
    });

    if (!res.ok) return NextResponse.json({ error: "AI provider failed" }, { status: 502 });
    const data = await res.json();
    const reply = data.choices?.[0]?.message?.content ?? "Samahani, jaribu tena.";

    await supabase.from("ai_messages").insert([
      { profile_id: user.id, role: "user", content: text, language },
      { profile_id: user.id, role: "assistant", content: reply, language },
    ]);

    return NextResponse.json({ reply });
  } catch (e) {
    console.error("AI error", e);
    return NextResponse.json({ error: "Unexpected error" }, { status: 500 });
  }
}
