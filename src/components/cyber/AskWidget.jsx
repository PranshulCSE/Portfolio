"use client";

import { useState } from "react";
import { Send, Sparkles, X } from "lucide-react";
import { soundEngine } from "@/lib/soundEngine";

const QUICK_PROMPTS = [
  "What is his tech stack?",
  "Tell me about Kaizen & GTECH",
  "Internship experience?",
  "Achievements & DSA stats?",
];

export default function AskWidget({ profile }) {
  const firstName = (profile?.name || "Pranshul").split(" ")[0];
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: `Hey! I'm ${firstName}'s portfolio assistant. Ask me about his MERN + AI stack, GTECH Code, Kaizen AI Resume Optimizer, internships, or DSA stats.`,
    },
  ]);

  const askQuestion = async (text) => {
    const q = (text || input).trim();
    if (!q || loading) return;

    soundEngine.playClick();
    setMessages((m) => [...m, { role: "user", text: q }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q }),
      });
      const data = await res.json();
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          text: data?.answer || "Couldn't fetch an answer right now.",
        },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "assistant", text: "Connection error — try again in a moment." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[70]">
      {!open ? (
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setOpen(true);
          }}
          onMouseEnter={() => soundEngine.playHover()}
          className="group flex items-center gap-2.5 rounded-full border border-[#38BDF8]/60 bg-[#080B12]/95 px-4 py-2.5 font-mono text-xs font-bold text-white shadow-[0_0_26px_rgba(37,99,235,0.35),0_0_20px_rgba(255,30,56,0.22)] backdrop-blur-md transition-all hover:scale-105 hover:border-[#FF475E] hover:shadow-[0_0_38px_rgba(56,189,248,0.45)]"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#38BDF8] transition-transform group-hover:rotate-12" />
          <span>Ask {firstName}</span>
          <span className="rounded border border-[#FF1E38]/40 bg-[#FF1E38]/15 px-1.5 py-0.5 text-[9px] text-[#FF475E]">
            AI
          </span>
        </button>
      ) : (
        <div className="flex w-[min(92vw,370px)] flex-col overflow-hidden rounded-xl border border-[#FF1E38]/60 bg-[#09090C]/95 shadow-[0_0_50px_rgba(255,30,56,0.32)] backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#12090C] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF1E38]" />
              <span className="font-mono text-xs font-bold tracking-wider text-white">
                ASK {firstName.toUpperCase()} // AI
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setOpen(false);
              }}
              className="rounded p-1 text-slate-400 hover:bg-white/10 hover:text-white"
              aria-label="Close Ask AI"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-72 space-y-3 overflow-y-auto p-4 font-sans text-xs leading-relaxed">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`whitespace-pre-line rounded-lg px-3.5 py-2.5 ${
                  m.role === "user"
                    ? "ml-8 border border-[#FF1E38]/45 bg-[#FF1E38]/15 text-white"
                    : "mr-4 border border-white/10 bg-[#111218] text-justify text-slate-200"
                }`}
              >
                {m.text}
              </div>
            ))}
            {loading && (
              <div className="mr-8 rounded-lg border border-white/10 bg-[#111218] px-3.5 py-2 font-mono text-[11px] text-[#FF475E]">
                querying portfolio.db...
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5 border-t border-white/[0.06] px-3 py-2">
            {QUICK_PROMPTS.map((qp) => (
              <button
                key={qp}
                type="button"
                onClick={() => askQuestion(qp)}
                className="rounded border border-white/10 bg-[#0D0E13] px-2 py-1 font-mono text-[10px] text-slate-300 transition-colors hover:border-[#FF1E38] hover:text-[#FF475E]"
              >
                {qp}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              askQuestion();
            }}
            className="flex items-center gap-2 border-t border-white/10 bg-[#050507] p-2.5"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Ask anything about ${firstName}...`}
              className="flex-1 bg-transparent px-2 py-1 text-xs text-white placeholder:text-slate-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="flex h-8 w-8 items-center justify-center rounded bg-[#E61932] text-white transition-colors hover:bg-[#FF1E38] disabled:opacity-40"
              aria-label="Send question"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
