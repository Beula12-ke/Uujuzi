"use client";
import React, { useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Send, Mic, Sparkles, Trash2 } from "lucide-react";

const PROMPTS = [
  "How should I price plumbing in Nairobi?",
  "How do I handle a difficult client?",
  "What are my rights if a client doesn't pay?",
  "Nifundishe jinsi ya kujitangaza kwa wateja.",
];

export default function AiPage() {
  const supabase = createClient();
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; content: string }[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data } = await supabase.from("ai_messages").select("role, content").eq("profile_id", user.id).order("created_at").limit(30);
      if (data) setMessages(data as any);
    }
    load();
  }, []);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  async function send(text?: string) {
    const msg = (text ?? input).trim();
    if (!msg || loading) return;
    setInput("");
    setMessages((m) => [...m, { role: "user", content: msg }]);
    setLoading(true);

    const res = await fetch("/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: msg }),
    });
    const data = await res.json();
    setMessages((m) => [...m, { role: "assistant", content: data.reply || data.error || "No response" }]);
    setLoading(false);
  }

  function startVoice() {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) { alert("Voice not supported on this browser"); return; }
    const rec = new SpeechRecognition();
    rec.lang = "sw-KE";
    rec.interimResults = false;
    rec.onresult = (e: any) => { const text = e.results[0][0].transcript; send(text); };
    rec.onend = () => setListening(false);
    setListening(true);
    rec.start();
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] px-4 py-8 pb-24">
      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold">Ask <span className="text-[#E86C2C]">Mwanga AI</span></h1>
            <p className="text-sm text-[#6B6058]">Swahili &amp; English • trade advice, rights, pricing</p>
          </div>
          <button onClick={() => setMessages([])} className="rounded-xl border border-black/10 p-2 text-[#6B6058] hover:bg-white" aria-label="Clear chat">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>

        {messages.length === 0 && (
          <div className="mt-6 grid gap-2 sm:grid-cols-2">
            {PROMPTS.map((p) => (
              <button key={p} onClick={() => send(p)}
                className="flex items-center gap-2 rounded-xl bg-white p-3 text-left text-sm text-[#5C524A] shadow-sm hover:border-[#E86C2C] border border-transparent">
                <Sparkles className="h-4 w-4 text-[#E86C2C]" /> {p}
              </button>
            ))}
          </div>
        )}

        <div className="mt-6 flex-1 space-y-3 overflow-y-auto rounded-2xl bg-white p-5 shadow-sm">
          {messages.map((m, i) => (
            <div key={i} className={`max-w-[85%] rounded-xl p-3 text-sm ${
              m.role === "user" ? "ml-auto bg-[#D9531E] text-white" : "mr-auto bg-[#F5EFE8] text-[#1E1B18]"
            }`}>
              {m.content}
            </div>
          ))}
          {loading && <p className="text-xs text-[#6B6058]">Mwanga is thinking...</p>}
          <div ref={endRef} />
        </div>

        <form onSubmit={(e) => { e.preventDefault(); send(); }} className="mt-4 flex gap-2">
          <button type="button" onClick={startVoice}
            className={`rounded-xl border px-4 ${listening ? "border-[#D9531E] bg-[#FDE8E0]" : "border-black/10 bg-white"}`}
            aria-label="Voice input">
            <Mic className="h-5 w-5 text-[#D9531E]" />
          </button>
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type or speak..."
            className="flex-1 rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none" />
          <button type="submit" className="rounded-xl bg-[#D9531E] px-4 text-white" aria-label="Send">
            <Send className="h-5 w-5" />
          </button>
        </form>
      </div>
    </div>
  );
}
