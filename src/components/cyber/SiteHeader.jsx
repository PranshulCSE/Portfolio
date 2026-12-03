"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Volume2, VolumeX, X, ArrowUpRight, RotateCcw } from "lucide-react";
import { soundEngine } from "@/lib/soundEngine";
import CyberEmblem from "./CyberEmblem";

export default function SiteHeader({ profile, onReplayIntro }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [muted, setMuted] = useState(false);
  const [audioActive, setAudioActive] = useState(false);
  const [emblemPulse, setEmblemPulse] = useState(false);
  const [clock, setClock] = useState("--:--:--");

  const fullName = profile?.name || "Pranshul";
  const shortLocation = (profile?.location || "Delhi, India")
    .split(",")[0]
    .trim()
    .toUpperCase();

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setClock(
        now.toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        })
      );
    };
    updateTime();
    const id = setInterval(updateTime, 1000);

    setMuted(soundEngine.isMuted());
    setAudioActive(soundEngine.isAmbientRunning());
    const unsub = soundEngine.subscribe((state) => {
      setMuted(state.muted);
      setAudioActive(state.ambientRunning);
    });

    const onDock = () => {
      setEmblemPulse(true);
      setTimeout(() => setEmblemPulse(false), 900);
    };
    window.addEventListener("cyber:emblem-docked", onDock);

    return () => {
      clearInterval(id);
      unsub();
      window.removeEventListener("cyber:emblem-docked", onDock);
    };
  }, []);

  const toggleSound = () => {
    if (muted) {
      soundEngine.setMuted(false);
      soundEngine.playClick();
      soundEngine.startAmbient();
      setMuted(false);
      setAudioActive(true);
    } else if (audioActive) {
      soundEngine.stopAmbient();
      soundEngine.setMuted(true);
      setMuted(true);
      setAudioActive(false);
    } else {
      soundEngine.setMuted(false);
      soundEngine.startAmbient();
      setAudioActive(true);
      setMuted(false);
    }
  };

  const navItems = [
    { num: "01", label: "HOME // TERMINAL", href: "/" },
    { num: "02", label: "SKILLS & ARSENAL", href: "/skills" },
    { num: "03", label: "IDEAS TO BUILDS", href: "/projects" },
    { num: "04", label: "THOUGHTS & CERTS", href: "/certificates" },
    { num: "05", label: "SHOOT A MESSAGE", href: "/contact" },
  ];

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-[#050506]/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-4 sm:px-8">
          <Link
            href="/"
            onMouseEnter={() => soundEngine.playHover()}
            onClick={() => soundEngine.playClick()}
            className="group flex items-center gap-2.5"
          >
            <span
              className={`flex h-8 w-8 items-center justify-center rounded border border-[#FF1E38]/40 bg-[#12070B] text-[#FF1E38] transition-all duration-300 group-hover:border-[#38BDF8] group-hover:shadow-[0_0_16px_rgba(255,30,56,0.55)] ${
                emblemPulse
                  ? "scale-125 border-[#38BDF8] shadow-[0_0_24px_rgba(255,30,56,0.85)]"
                  : ""
              }`}
            >
              <CyberEmblem className="h-6 w-6" />
            </span>
            <span className="font-display text-sm font-bold tracking-wide text-white sm:text-base">
              {fullName}
            </span>
          </Link>

          <div className="hidden items-center gap-3 font-mono text-[11px] tracking-[0.18em] text-slate-400 md:flex">
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]" />
              {shortLocation}, IN
            </span>
            <span className="text-slate-600">//</span>
            <span className="tabular-nums text-slate-300">{clock}</span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleSound}
              onMouseEnter={() => soundEngine.playHover()}
              title={muted ? "Enable audio" : "Toggle ambient audio"}
              className="flex items-center gap-2 rounded border border-white/10 bg-[#0B0C10] px-2.5 py-1.5 font-mono text-[10px] tracking-wider text-slate-300 transition-colors hover:border-[#FF1E38]/70 hover:text-[#FF475E]"
            >
              {muted ? (
                <VolumeX className="h-3.5 w-3.5 text-slate-500" />
              ) : (
                <Volume2 className="h-3.5 w-3.5 text-[#FF1E38]" />
              )}
              <span className="hidden sm:inline">{muted ? "MUTED" : "AUDIO"}</span>
              {!muted && (
                <span className="flex h-3 items-end gap-0.5">
                  <span className={`w-0.5 rounded-full bg-[#FF1E38] ${audioActive ? "animate-eq1" : "h-1.5"}`} />
                  <span className={`w-0.5 rounded-full bg-[#FF1E38] ${audioActive ? "animate-eq2" : "h-2.5"}`} />
                  <span className={`w-0.5 rounded-full bg-[#FF1E38] ${audioActive ? "animate-eq3" : "h-1"}`} />
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setMenuOpen(true);
              }}
              onMouseEnter={() => soundEngine.playHover()}
              className="flex items-center gap-2 rounded border border-[#38BDF8]/55 bg-gradient-to-r from-[#2563EB]/20 to-[#FF1E38]/20 px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-[0.18em] text-white transition-all hover:border-[#38BDF8] hover:from-[#2563EB] hover:to-[#E61932]"
            >
              <span>MENU</span>
              <span className="grid grid-cols-2 gap-0.5">
                <span className="h-1 w-1 bg-current" />
                <span className="h-1 w-1 bg-current" />
                <span className="h-1 w-1 bg-current" />
                <span className="h-1 w-1 bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#050506]/95 p-6 backdrop-blur-xl sm:p-12">
          <div className="cyber-grid-bg pointer-events-none fixed inset-0 opacity-40" />

          <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4">
            <div className="font-mono text-xs tracking-[0.2em] text-[#FF1E38]">
              // NAVIGATION.SYS — {fullName.toUpperCase()}
            </div>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setMenuOpen(false);
              }}
              className="flex items-center gap-2 rounded border border-white/15 px-3 py-1.5 font-mono text-xs text-slate-300 hover:border-[#FF1E38] hover:text-[#FF475E]"
            >
              <span>CLOSE</span>
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav className="relative z-10 mx-auto flex w-full max-w-4xl flex-col gap-3 py-8">
            {navItems.map((item, idx) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              const isBlue = idx % 2 === 0;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    soundEngine.playClick();
                    setMenuOpen(false);
                  }}
                  onMouseEnter={() => soundEngine.playHover()}
                  className={`group flex items-center justify-between border-b border-white/[0.08] py-4 transition-all ${
                    isBlue ? "hover:border-[#38BDF8]" : "hover:border-[#FF1E38]"
                  } ${
                    active ? (isBlue ? "text-[#38BDF8]" : "text-[#FF3B52]") : "text-white"
                  }`}
                >
                  <div className="flex items-baseline gap-5">
                    <span className={`font-mono text-xs ${isBlue ? "text-[#38BDF8]" : "text-[#FF1E38]"}`}>
                      {item.num}
                    </span>
                    <span className="font-display text-2xl font-bold tracking-tight transition-transform group-hover:translate-x-2 sm:text-4xl">
                      {item.label}
                    </span>
                  </div>
                  <ArrowUpRight
                    className={`h-5 w-5 text-slate-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                      isBlue ? "group-hover:text-[#38BDF8]" : "group-hover:text-[#FF1E38]"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 font-mono text-xs text-slate-400">
            <div className="flex flex-wrap items-center gap-4">
              {onReplayIntro && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setMenuOpen(false);
                    onReplayIntro();
                  }}
                  className="inline-flex items-center gap-1.5 text-[#FF475E] hover:underline"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  REPLAY BOOT INTRO
                </button>
              )}
              <Link
                href="/admin"
                onClick={() => setMenuOpen(false)}
                className="text-slate-500 hover:text-[#FF3B52]"
              >
                /admin_panel
              </Link>
            </div>
            <div className="text-[11px] tracking-widest text-slate-500">
              {profile?.email || "threjapranshul@gmail.com"}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
