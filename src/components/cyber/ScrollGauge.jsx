"use client";

import { useEffect, useState } from "react";

export default function ScrollGauge() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / max) * 100))) : 0;
      setProgress(pct);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="pointer-events-none fixed left-0 top-24 z-40 hidden lg:block">
        <div className="flex flex-col items-center gap-2 rounded-r-md border border-l-0 border-[#38BDF8]/45 bg-[#09090C]/90 px-2 py-3 backdrop-blur">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]" />
          <span
            className="font-mono text-[9px] font-bold tracking-[0.25em] text-slate-300"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            MERN // AI DEV
          </span>
        </div>
      </div>

      <div className="pointer-events-none fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2 xl:flex">
        <span className="font-mono text-[9px] tabular-nums text-[#38BDF8]">
          {String(progress).padStart(2, "0")}%
        </span>
        <div className="relative h-28 w-1.5 overflow-hidden rounded-full border border-white/15 bg-[#09090C]/90">
          <div
            className="w-full rounded-full bg-gradient-to-b from-[#38BDF8] via-[#3B82F6] to-[#FF1E38] shadow-[0_0_10px_#38BDF8] transition-[height] duration-75"
            style={{ height: `${Math.max(8, progress)}%` }}
          />
        </div>
        <span className="font-mono text-[8px] tracking-widest text-slate-500">SYS</span>
      </div>
    </>
  );
}
