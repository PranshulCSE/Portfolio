"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const LINES = [
  { prompt: "whoami", output: null },
  { prompt: null, output: "name" },
  { prompt: "cat mission.txt", output: null },
  { prompt: null, output: "mission" },
];

export default function TerminalHero({ profile }) {
  const name = profile?.name || "Pranshul";
  const title = profile?.title || "MERN Stack Developer";
  const tagline =
    profile?.tagline ||
    "MERN-Stack Developer & MCA student building AI-integrated full-stack applications.";

  const script = [
    { cmd: "whoami" },
    { text: `${name} — ${title}` },
    { cmd: "cat mission.txt" },
    { text: tagline },
  ];

  const [visibleLines, setVisibleLines] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [ctaVisible, setCtaVisible] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      setVisibleLines(script.length);
      setCtaVisible(true);
      return;
    }

    if (visibleLines >= script.length) {
      const t = setTimeout(() => setCtaVisible(true), 200);
      return () => clearTimeout(t);
    }

    const current = script[visibleLines];
    const isCommand = Boolean(current.cmd);
    const fullText = isCommand ? current.cmd : current.text;

    if (charCount < fullText.length) {
      const t = setTimeout(() => setCharCount((c) => c + 1), isCommand ? 45 : 12);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setVisibleLines((v) => v + 1);
        setCharCount(0);
      }, isCommand ? 250 : 450);
      return () => clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [charCount, visibleLines, reduceMotion]);

  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20">
      <p className="eyebrow">// portfolio.init()</p>
      <h1 className="mt-3 max-w-2xl font-mono text-3xl font-bold leading-tight text-ink sm:text-4xl">
        Building full-stack products,{" "}
        <span className="text-mint">one commit at a time.</span>
      </h1>

      <div className="mt-10 overflow-hidden rounded-xl border border-line shadow-panel">
        {/* Title bar */}
        <div className="flex items-center gap-2 border-b border-line bg-elevated px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-rose" />
          <span className="h-3 w-3 rounded-full bg-amber" />
          <span className="h-3 w-3 rounded-full bg-mint" />
          <span className="ml-3 font-mono text-xs text-muted">bash — intro.sh</span>
        </div>

        {/* Body */}
        <div className="min-h-[220px] bg-surface p-5 font-mono text-sm sm:p-7 sm:text-base">
          {script.slice(0, visibleLines).map((line, i) =>
            line.cmd ? (
              <p key={i} className="mb-1">
                <span className="text-mint">pranshul@dev</span>
                <span className="text-muted">:~$</span>{" "}
                <span className="text-ink">{line.cmd}</span>
              </p>
            ) : (
              <p key={i} className="mb-3 pl-1 text-muted">
                {line.text}
              </p>
            )
          )}

          {visibleLines < script.length && (
            <p className="mb-1">
              {script[visibleLines].cmd ? (
                <>
                  <span className="text-mint">pranshul@dev</span>
                  <span className="text-muted">:~$</span>{" "}
                  <span className="text-ink">
                    {script[visibleLines].cmd.slice(0, charCount)}
                  </span>
                </>
              ) : (
                <span className="pl-1 text-muted">
                  {script[visibleLines].text.slice(0, charCount)}
                </span>
              )}
              <span className="animate-blink text-mint">▌</span>
            </p>
          )}
        </div>
      </div>

      <div
        className={`mt-8 flex flex-wrap gap-3 transition-opacity duration-500 ${
          ctaVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <Link href="/projects" className="btn-primary">
          → view_projects()
        </Link>
        {profile?.resumeUrl ? (
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            → download_resume()
          </a>
        ) : (
          <Link href="/contact" className="btn-ghost">
            → get_in_touch()
          </Link>
        )}
      </div>
    </section>
  );
}
