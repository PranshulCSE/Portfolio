"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { soundEngine } from "@/lib/soundEngine";

gsap.registerPlugin(ScrollTrigger);

const MANIFESTO_TOKENS = [
  { word: "I", accent: false },
  { word: "DON'T", accent: false },
  { word: "JUST", accent: false },
  { word: "READ", accent: false },
  { word: "DOCS", accent: false },
  { word: "—", accent: false },
  { word: "I", accent: "blue" },
  { word: "BUILD", accent: "blue" },
  { word: "THINGS.", accent: false },
  { word: "I", accent: false },
  { word: "TURN", accent: false },
  { word: "IDEAS", accent: false },
  { word: "INTO", accent: false },
  { word: "WORKING", accent: "red" },
  { word: "SYSTEMS", accent: false },
  { word: "THROUGH", accent: false },
  { word: "HANDS-ON", accent: false },
  { word: "EXPERIMENTATION,", accent: "blue" },
  { word: "CONSTANTLY", accent: false },
  { word: "EXPLORING", accent: "red" },
  { word: "WHAT'S", accent: false },
  { word: "POSSIBLE", accent: false },
  { word: "WITH", accent: false },
  { word: "CODE,", accent: "blue" },
  { word: "AI,", accent: "red" },
  { word: "AND", accent: false },
  { word: "TECHNOLOGY.", accent: false },
];

export default function ManifestoSection({ profile, certCount }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const words = el.querySelectorAll(".manifesto-word");
      gsap.fromTo(
        words,
        { opacity: 0.22 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: el.querySelector(".manifesto-trigger"),
            start: "top 78%",
            end: "bottom 48%",
            scrub: 0.6,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    { label: "DSA PROBLEMS SOLVED", value: profile?.stats?.problemsSolved || "350+" },
    { label: "LEETCODE STREAK", value: profile?.stats?.streak || "100-day" },
    { label: "CERTIFICATES EARNED", value: profile?.stats?.certificates || `${certCount || 30}+` },
    { label: "TEAMS MENTORED", value: profile?.stats?.mentored || "140+" },
  ];

  const experience = profile?.experience || [];
  const achievements = profile?.achievements || [];

  return (
    <section
      id="manifesto"
      ref={containerRef}
      className="cyber-grid-bg relative border-b border-white/[0.08] bg-[#050506] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12">
        {/* Scroll-Scrubbed Giant Typography */}
        <div className="manifesto-trigger pb-20 sm:pb-28">
          <p className="text-justify font-display text-3xl font-bold uppercase leading-[1.08] tracking-tight sm:text-5xl lg:text-[4.2rem]">
            {MANIFESTO_TOKENS.map((t, idx) => (
              <span
                key={idx}
                className={`manifesto-word mr-[0.26em] inline-block transition-colors ${
                  t.accent === "blue"
                    ? "text-[#38BDF8]"
                    : t.accent === "red"
                    ? "text-[#FF1E38]"
                    : "text-white"
                }`}
              >
                {t.word}
              </span>
            ))}
          </p>
        </div>

        {/* [ ABOUT ME ] Split Grid */}
        <div className="grid grid-cols-1 gap-8 border-t border-white/[0.08] pt-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs tracking-[0.2em] text-[#38BDF8]">
              [ ABOUT ME ]
            </span>
          </div>

          <div className="space-y-6 lg:col-span-8">
            <p className="text-justify font-sans text-base leading-relaxed text-slate-200 sm:text-lg">
              {profile?.summary}
            </p>
            <p className="text-justify font-sans text-sm leading-relaxed text-slate-400 sm:text-base">
              Driven by{" "}
              <span className="font-mono font-semibold text-[#60A5FA]">curiosity</span>{" "}
              over static tutorials — I learn by architecting real backends, optimizing Redis pipelines, and turning raw concepts into{" "}
              <span className="font-mono font-semibold text-[#FF475E]">
                &lt;systems/&gt;
              </span>{" "}
              that scale cleanly.
            </p>

            {/* Key Telemetry Stats Strip */}
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-white/[0.08] bg-white/[0.08] sm:grid-cols-4">
              {stats.map((s, idx) => (
                <div
                  key={s.label}
                  onMouseEnter={() => soundEngine.playHover()}
                  className={`bg-[#09090D] p-4 transition-colors ${
                    idx % 2 === 0 ? "hover:bg-[#0A1324]" : "hover:bg-[#140A0E]"
                  }`}
                >
                  <p
                    className={`font-display text-2xl font-bold sm:text-3xl ${
                      idx % 2 === 0 ? "text-[#38BDF8]" : "text-[#FF1E38]"
                    }`}
                  >
                    {s.value}
                  </p>
                  <p className="mt-1 font-mono text-[10px] tracking-[0.14em] text-slate-400">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chronological Experience Log */}
        {experience.length > 0 && (
          <div className="mt-16 grid grid-cols-1 gap-8 border-t border-white/[0.08] pt-14 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="font-mono text-xs tracking-[0.2em] text-[#FF1E38]">
                [ EXPERIENCE.LOG ]
              </span>
              <p className="mt-2 max-w-xs text-justify font-sans text-xs leading-relaxed text-slate-500">
                Production engineering internships across AI tooling, enterprise REST APIs, and full-stack MERN shipping.
              </p>
            </div>

            <div className="space-y-4 lg:col-span-8">
              {experience.map((exp, i) => {
                const isBlue = i % 2 === 0;
                return (
                  <div
                    key={i}
                    onMouseEnter={() => soundEngine.playHover()}
                    className={`group rounded-lg border border-white/[0.08] bg-[#0A0A0E] p-5 transition-all ${
                      isBlue
                        ? "hover:border-[#38BDF8]/55 hover:bg-[#0A101E]"
                        : "hover:border-[#FF1E38]/55 hover:bg-[#110A0D]"
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-3">
                        <span
                          className={`font-mono text-xs font-bold ${
                            isBlue ? "text-[#38BDF8]" : "text-[#FF1E38]"
                          }`}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <h3 className="font-display text-base font-bold text-white sm:text-lg">
                          {exp.role}{" "}
                          <span className="font-normal text-slate-400">— {exp.company}</span>
                        </h3>
                      </div>
                      <span
                        className={`rounded border px-2.5 py-0.5 font-mono text-[10px] tracking-wider ${
                          isBlue
                            ? "border-[#38BDF8]/40 bg-[#2563EB]/15 text-[#60A5FA]"
                            : "border-[#FF1E38]/40 bg-[#FF1E38]/12 text-[#FF5C70]"
                        }`}
                      >
                        {exp.duration}
                      </span>
                    </div>
                    {exp.location && (
                      <p className="mt-1 pl-7 font-mono text-[11px] text-slate-500">
                        {exp.location}
                      </p>
                    )}
                    {exp.points?.length > 0 && (
                      <ul className="mt-3 space-y-1.5 pl-7">
                        {exp.points.map((pt, j) => (
                          <li key={j} className="flex gap-2 text-justify text-xs leading-relaxed text-slate-400 sm:text-sm">
                            <span className={isBlue ? "text-[#38BDF8]" : "text-[#FF1E38]"}>›</span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Leadership & Achievements Grid from Resume */}
        {achievements.length > 0 && (
          <div className="mt-16 grid grid-cols-1 gap-8 border-t border-white/[0.08] pt-14 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="font-mono text-xs tracking-[0.2em] text-[#38BDF8]">
                [ ACHIEVEMENTS // LEADERSHIP ]
              </span>
              <p className="mt-2 max-w-xs text-justify font-sans text-xs leading-relaxed text-slate-500">
                Highlights from competitive programming, academics, and national hackathon operations.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
              {achievements.map((ach, i) => {
                const isBlue = i % 2 === 0;
                return (
                  <div
                    key={i}
                    onMouseEnter={() => soundEngine.playHover()}
                    className={`rounded-lg border border-white/[0.08] bg-[#0A0A0E] p-5 transition-colors ${
                      isBlue ? "hover:border-[#38BDF8]/55" : "hover:border-[#FF1E38]/55"
                    }`}
                  >
                    <span
                      className={`font-mono text-[10px] font-bold tracking-[0.16em] ${
                        isBlue ? "text-[#38BDF8]" : "text-[#FF475E]"
                      }`}
                    >
                      {ach.tag}
                    </span>
                    <h4 className="mt-1.5 font-display text-base font-bold text-white">
                      {ach.title}
                    </h4>
                    <p className="mt-2 text-justify text-xs leading-relaxed text-slate-400">
                      {ach.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
