"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ScrambleText from "./ScrambleText";
import TechIconsGrid from "./TechIconsGrid";
import { soundEngine } from "@/lib/soundEngine";

function SkillVector({ kind }) {
  if (kind === "mern") {
    return (
      <svg viewBox="0 0 180 100" className="h-20 w-36 text-[#38BDF8]" fill="none">
        <ellipse cx="90" cy="50" rx="54" ry="18" stroke="currentColor" strokeWidth="2.4" transform="rotate(-18 90 50)" />
        <ellipse cx="90" cy="50" rx="54" ry="18" stroke="#FF3B52" strokeWidth="2.4" transform="rotate(18 90 50)" />
        <ellipse cx="90" cy="50" rx="54" ry="18" stroke="currentColor" strokeWidth="2.4" transform="rotate(90 90 50)" />
        <circle cx="90" cy="50" r="7" fill="#FF1E38" />
      </svg>
    );
  }
  if (kind === "ai") {
    return (
      <svg viewBox="0 0 120 100" className="h-20 w-24 text-[#38BDF8]" fill="none">
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i * 30 * Math.PI) / 180;
          const x2 = 60 + Math.cos(angle) * 36;
          const y2 = 50 + Math.sin(angle) * 36;
          return (
            <line
              key={i}
              x1="60"
              y1="50"
              x2={x2}
              y2={y2}
              stroke={i % 2 === 0 ? "#38BDF8" : "#FF3B52"}
              strokeWidth="5.5"
              strokeLinecap="round"
            />
          );
        })}
        <circle cx="60" cy="50" r="9" fill="#071022" stroke="#38BDF8" strokeWidth="2" />
      </svg>
    );
  }
  if (kind === "ops") {
    return (
      <svg viewBox="0 0 160 100" className="h-20 w-32 text-[#FF3B52]" fill="none">
        <path
          d="M28 50 H70 L95 25 H126 M70 50 L95 75 H126"
          stroke="url(#opsGrad)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <defs>
          <linearGradient id="opsGrad" x1="28" y1="50" x2="126" y2="50" gradientUnits="userSpaceOnUse">
            <stop stopColor="#38BDF8" />
            <stop offset="1" stopColor="#FF1E38" />
          </linearGradient>
        </defs>
        <circle cx="26" cy="50" r="9" fill="#38BDF8" />
        <circle cx="70" cy="50" r="6.5" fill="#F4F5F7" />
        <circle cx="130" cy="25" r="9" fill="#FF1E38" />
        <circle cx="130" cy="75" r="9" fill="#3B82F6" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 180 100" className="h-20 w-36 text-[#38BDF8]" fill="none">
      <path
        d="M20 50 C45 15, 135 15, 160 50 C135 85, 45 85, 20 50 Z"
        stroke="currentColor"
        strokeWidth="3"
        fill="rgba(56,189,248,0.08)"
      />
      <circle cx="90" cy="50" r="20" stroke="#FF1E38" strokeWidth="3" />
      <circle cx="90" cy="50" r="9" fill="currentColor" />
    </svg>
  );
}

export default function SkillsArsenal({ profile }) {
  const groups = profile?.skills || [];
  const allSkillItems = groups.flatMap((g) => g.items || []);

  const cards = [
    {
      title: "MERN + FRONTEND",
      badge: "FULLSTACK // 01",
      kind: "mern",
      accent: "blue",
      footerLeft: "REACT · REDUX · NODE · JWT",
      footerRight: "99.9%",
    },
    {
      title: "AI & API AGENTS",
      badge: "NEURAL // AI",
      kind: "ai",
      accent: "dual",
      footerLeft: "GEMINI · CLAUDE · JUDGE0",
      footerRight: "12MS",
    },
    {
      title: "CLOUD & DEVOPS",
      badge: "INFRA // OPS",
      kind: "ops",
      accent: "red",
      footerLeft: "DOCKER · AWS EC2 · REDIS",
      footerRight: "24/7",
    },
  ];

  return (
    <section
      id="skills"
      className="cyber-grid-bg relative overflow-hidden border-b border-white/[0.08] bg-gradient-to-br from-[#071226] via-[#090910] to-[#1D070F] py-20 text-white sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_25%,rgba(37,99,235,0.22),transparent_45%),radial-gradient(circle_at_85%_75%,rgba(255,30,56,0.2),transparent_45%)]" />
      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-12">
        {/* Header Row */}
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-white/[0.1] pb-8 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#38BDF8]">
              02
            </span>
            <h2 className="mt-1 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-6xl lg:text-7xl">
              <ScrambleText text="SKILLS & TOOLS" replayOnHover />
            </h2>
          </div>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <p className="font-mono text-xs font-bold tracking-[0.18em] text-slate-300">
              THE WEAPONS IN MY ARSENAL.
            </p>
            <Link
              href="/skills"
              onClick={() => soundEngine.playClick()}
              onMouseEnter={() => soundEngine.playHover()}
              className="inline-flex items-center gap-1.5 rounded border border-[#38BDF8]/60 bg-[#0B1222]/90 px-4 py-2 font-mono text-[11px] font-bold tracking-wider text-[#38BDF8] shadow-[0_0_20px_rgba(37,99,235,0.28)] transition-all hover:-translate-y-0.5 hover:border-[#FF1E38] hover:text-[#FF475E]"
            >
              <span>FULL STACK &amp; EDUCATION</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* 3 Architectural Vector Cards */}
        <div className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {cards.map((card) => {
            const borderClass =
              card.accent === "blue"
                ? "border-[#38BDF8]/30 hover:border-[#38BDF8] hover:shadow-[0_0_30px_-8px_rgba(56,189,248,0.4)]"
                : card.accent === "red"
                ? "border-[#FF1E38]/30 hover:border-[#FF1E38] hover:shadow-[0_0_30px_-8px_rgba(255,30,56,0.4)]"
                : "border-white/15 hover:border-[#38BDF8]/80 hover:shadow-[0_0_30px_-8px_rgba(59,130,246,0.35)]";

            const badgeClass =
              card.accent === "red"
                ? "border border-[#FF1E38]/50 bg-[#FF1E38]/15 text-[#FF475E]"
                : card.accent === "blue"
                ? "border border-[#38BDF8]/50 bg-[#2563EB]/20 text-[#60A5FA]"
                : "bg-gradient-to-r from-[#2563EB] to-[#E61932] text-white";

            return (
              <div
                key={card.title}
                onMouseEnter={() => soundEngine.playHover()}
                className={`group flex flex-col justify-between rounded-sm border bg-[#070911]/85 p-6 backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 ${borderClass}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-mono text-sm font-bold tracking-[0.12em] text-white">
                    {card.title}
                  </h3>
                  <span className={`rounded px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider ${badgeClass}`}>
                    {card.badge}
                  </span>
                </div>

                <div className="flex items-center justify-center py-5 transition-transform duration-300 group-hover:scale-105">
                  <SkillVector kind={card.kind} />
                </div>

                <div className="flex items-center justify-between border-t border-white/[0.1] pt-3 font-mono text-[10px] font-bold tracking-[0.14em] text-slate-400">
                  <span>{card.footerLeft}</span>
                  <span className={card.accent === "red" ? "text-[#FF475E]" : "text-[#38BDF8]"}>
                    {card.footerRight}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dark Obsidian Showcase Housing All Brand Tech Icons from Uploaded Image + Resume */}
        <TechIconsGrid extraSkills={allSkillItems} />
      </div>
    </section>
  );
}
