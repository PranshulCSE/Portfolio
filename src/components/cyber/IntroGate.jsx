"use client";

import { useEffect, useRef, useState } from "react";
import { Power } from "lucide-react";
import { soundEngine } from "@/lib/soundEngine";
import CyberEmblem from "./CyberEmblem";

function detectDeviceLabel() {
  if (typeof navigator === "undefined") return "WORKSTATION // OS";
  const ua = navigator.userAgent || "";
  if (/Mac/i.test(ua)) return "MAC // APPLE macOS";
  if (/Win/i.test(ua)) return "PC // WINDOWS 11";
  if (/Linux/i.test(ua)) return "LINUX // KERNEL X64";
  if (/Android/i.test(ua)) return "MOBILE // ANDROID";
  if (/iPhone|iPad/i.test(ua)) return "APPLE // iOS";
  return "SYSTEM // BROWSER CLIENT";
}

export default function IntroGate({ profile, onComplete }) {
  const brand = (profile?.name || "PRANSHUL").split(" ")[0].toUpperCase();
  const handle = brand.toLowerCase();
  const fallbackLocation = (profile?.location || "DELHI, INDIA").toUpperCase();

  // stages: idle -> booting -> terminal -> zooming -> done
  const [stage, setStage] = useState("idle");
  const [visibleTermLines, setVisibleTermLines] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [telemetry, setTelemetry] = useState({
    device: "DETECTING...",
    battery: "AC // 100% [PWR]",
    ip: "127.0.0.1",
    location: fallbackLocation,
  });

  const timerRefs = useRef([]);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem("cyber_intro_seen_v2") === "1") {
      setStage("done");
      onCompleteRef.current?.({ withSlash: false });
      return;
    }

    const device = detectDeviceLabel();
    setTelemetry((t) => ({ ...t, device }));

    if (typeof navigator !== "undefined" && typeof navigator.getBattery === "function") {
      navigator
        .getBattery()
        .then((bat) => {
          const pct = Math.round(bat.level * 100);
          const tag = bat.charging ? "[CHG]" : "[BAT]";
          setTelemetry((t) => ({ ...t, battery: `${pct}% ${tag}` }));
        })
        .catch(() => {});
    }

    fetch("/api/telemetry")
      .then((r) => r.json())
      .then((data) => {
        setTelemetry((t) => ({
          ...t,
          ip: data?.ip || t.ip,
          location: data?.location || fallbackLocation,
        }));
      })
      .catch(() => {});
  }, [fallbackLocation]);

  const clearTimers = () => {
    timerRefs.current.forEach((id) => clearTimeout(id));
    timerRefs.current = [];
  };

  const finishIntro = (withSlash = true) => {
    clearTimers();
    if (typeof window !== "undefined") {
      sessionStorage.setItem("cyber_intro_seen_v2", "1");
    }
    setStage("done");
    onCompleteRef.current?.({ withSlash });
  };

  const triggerEnter = () => {
    if (stage !== "idle") return;
    soundEngine.setMuted(false);
    soundEngine.playClick();
    soundEngine.playBootSequence();
    setStage("booting");
    setTilt({ x: 0, y: 0 });

    const t1 = setTimeout(() => {
      setStage("terminal");
      setVisibleTermLines(1);
      soundEngine.playKeyTick();
    }, 1150);

    const lineSteps = [2, 3, 4, 5, 6, 7];
    lineSteps.forEach((step, idx) => {
      const t = setTimeout(() => {
        setVisibleTermLines(step);
        if (step === 7) {
          soundEngine.playSuccessAccess();
        } else {
          soundEngine.playKeyTick();
        }
      }, 1350 + idx * 175);
      timerRefs.current.push(t);
    });

    const tZoom = setTimeout(() => {
      setStage("zooming");
      soundEngine.startAmbient();
    }, 2700);

    const tDone = setTimeout(() => {
      finishIntro(true);
    }, 3400);

    timerRefs.current.push(t1, tZoom, tDone);
  };

  useEffect(() => {
    if (stage === "done") return;
    const onKey = (e) => {
      if (e.key === "Enter" && stage === "idle") {
        e.preventDefault();
        triggerEnter();
      } else if (e.key === "Escape") {
        e.preventDefault();
        soundEngine.playClick();
        finishIntro(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  useEffect(() => () => clearTimers(), []);

  if (stage === "done") return null;

  const handleMouseMove = (e) => {
    if (stage !== "idle") return;
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    setTilt({ x: -ny * 2.2, y: nx * 2.8 });
  };

  return (
    <div
      data-cyber-intro="true"
      onMouseMove={handleMouseMove}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#000000] px-4 transition-all duration-700 ease-out ${
        stage === "zooming" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* Subtle Blue + Crimson ambient studio glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,rgba(37,99,235,0.16)_0%,transparent_55%),radial-gradient(ellipse_at_70%_45%,rgba(255,30,56,0.13)_0%,transparent_55%)]" />

      {/* Skip control */}
      <button
        type="button"
        onClick={() => {
          soundEngine.playClick();
          finishIntro(true);
        }}
        className="absolute right-5 top-5 z-30 rounded border border-white/15 bg-black/70 px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-slate-400 backdrop-blur transition-colors hover:border-[#FF1E38] hover:text-[#FF475E]"
      >
        SKIP INTRO [ESC]
      </button>

      {/* Center Stage: Photorealistic Crimson Laptop + Separate Enter CTA */}
      <div
        className="relative flex w-full max-w-[820px] flex-col items-center transition-transform duration-700 ease-out"
        style={{
          transformOrigin: "50% 38%",
          transform:
            stage === "zooming"
              ? "perspective(1400px) scale(2.9)"
              : stage === "terminal"
              ? "perspective(1400px) scale(1.26)"
              : `perspective(1400px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(1)`,
        }}
      >
        {/* 1376x768 Aspect-Locked Studio Laptop */}
        <div
          className="relative w-full select-none"
          style={{ aspectRatio: "1376 / 768" }}
        >
          <img
            src="/images/crimson-laptop.jpg"
            alt="Crimson Stealth Studio Laptop"
            draggable={false}
            className="pointer-events-none h-full w-full object-contain"
            style={{
              maskImage:
                "radial-gradient(ellipse 75% 84% at 50% 48%, black 64%, transparent 99%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 75% 84% at 50% 48%, black 64%, transparent 99%)",
            }}
          />

          {/* Chin Brand Wordmark centered below screen */}
          <div
            className="pointer-events-none absolute left-1/2 flex -translate-x-1/2 items-center justify-center"
            style={{ top: "61.85%" }}
          >
            <span className="font-display text-[8px] font-bold tracking-[0.58em] text-slate-200/85 drop-shadow-[0_0_8px_rgba(255,30,56,0.45)] sm:text-[10px]">
              {brand}
            </span>
          </div>

          {/* Exact OLED Display Overlay (Measured 26.85% L, 14.05% T, 46.3% W, 47.45% H) */}
          <div
            className="absolute overflow-hidden rounded-[4px]"
            style={{
              left: "26.85%",
              top: "14.05%",
              width: "46.3%",
              height: "47.45%",
            }}
          >
            {/* Subtle glossy OLED glass sheen */}
            <div className="pointer-events-none absolute inset-0 z-20 bg-[linear-gradient(125deg,rgba(255,255,255,0.03)_0%,transparent_44%,rgba(255,30,56,0.02)_100%)]" />

            {/* Stage: Idle */}
            {stage === "idle" && (
              <div className="flex h-full w-full flex-col items-center justify-center">
                <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF1E38]/40 shadow-[0_0_12px_#FF1E38]" />
              </div>
            )}

            {/* Stage: Booting (matching glowing symbol + WELCOME TO NAME'S PORTFOLIO in video) */}
            {stage === "booting" && (
              <div className="relative flex h-full w-full flex-col items-center justify-center bg-[#040407] px-4">
                <div className="crt-scanlines pointer-events-none absolute inset-0 z-10 opacity-75" />
                <div className="pointer-events-none absolute inset-x-0 top-1/2 h-24 -translate-y-1/2 bg-gradient-to-r from-transparent via-[#38BDF8]/15 to-transparent blur-xl" />
                <div className="relative flex items-center justify-center">
                  <div className="absolute h-16 w-16 animate-ping rounded-full bg-[#FF1E38]/25 sm:h-20 sm:w-20" />
                  <CyberEmblem className="relative h-12 w-12 animate-spin text-[#FF1E38] drop-shadow-[0_0_22px_rgba(255,30,56,0.9)] [animation-duration:4s] sm:h-16 sm:w-16" />
                </div>
                <p className="relative mt-3 bg-gradient-to-r from-[#38BDF8] via-[#E2E8F0] to-[#38BDF8] bg-clip-text text-center font-display text-xs font-bold tracking-[0.22em] text-transparent drop-shadow-[0_0_16px_rgba(56,189,248,0.55)] sm:text-lg">
                  WELCOME TO {brand}&apos;S
                  <br />
                  PORTFOLIO
                </p>
                <p className="relative mt-1.5 text-center font-mono text-[7px] tracking-[0.28em] text-slate-400 sm:text-[10px]">
                  INITIALIZING NEURAL KERNEL • KALI LINUX
                </p>
                <div className="mt-3 h-1 w-32 overflow-hidden rounded-full bg-[#0D1628] sm:w-48">
                  <div className="h-full w-full animate-[rise_0.9s_ease-out] bg-gradient-to-r from-[#38BDF8] via-[#3B82F6] to-[#FF1E38]" />
                </div>
              </div>
            )}

            {/* Stage: Terminal Telemetry (matching 00:03–00:05) */}
            {(stage === "terminal" || stage === "zooming") && (
              <div className="relative flex h-full w-full flex-col bg-[#06070A] p-2.5 font-mono text-[8px] sm:p-5 sm:text-[11px] md:text-xs">
                <div className="crt-scanlines pointer-events-none absolute inset-0 z-10 opacity-50" />

                {/* Mac Terminal Header */}
                <div className="relative z-10 mb-2 flex items-center justify-between border-b border-white/10 pb-1.5 sm:mb-3 sm:pb-2">
                  <div className="flex items-center gap-1 sm:gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#FF5F56] sm:h-2.5 sm:w-2.5" />
                    <span className="h-2 w-2 rounded-full bg-[#FFBD2E] sm:h-2.5 sm:w-2.5" />
                    <span className="h-2 w-2 rounded-full bg-[#27C93F] sm:h-2.5 sm:w-2.5" />
                  </div>
                  <span className="text-[8px] text-slate-400 sm:text-[10px]">
                    {handle}@kali ~ (zsh)
                  </span>
                  <span className="rounded bg-[#FF1E38]/15 px-1 py-0.5 text-[7px] text-[#FF475E] sm:px-1.5 sm:text-[9px]">
                    TTY0
                  </span>
                </div>

                {/* Live Telemetry Lines */}
                <div className="relative z-10 space-y-1 leading-snug sm:space-y-1.5 sm:leading-relaxed">
                  {visibleTermLines >= 1 && (
                    <p className="text-[#4ADE80]">
                      ({handle}@kali)-[<span className="text-slate-300">~</span>]
                    </p>
                  )}
                  {visibleTermLines >= 2 && (
                    <p className="text-white">
                      <span className="text-[#FF1E38]">$</span> system_{handle}{" "}
                      <span className="inline-block h-2.5 w-1.5 animate-blink bg-[#FF1E38] align-middle sm:h-3.5 sm:w-2" />
                    </p>
                  )}
                  {visibleTermLines >= 3 && (
                    <p className="pt-0.5 text-slate-300 sm:pt-1">
                      <span className="text-[#FF475E]">[+] DEVICE&nbsp;&nbsp;&nbsp;:</span>{" "}
                      <span className="font-semibold text-[#4ADE80]">{telemetry.device}</span>
                    </p>
                  )}
                  {visibleTermLines >= 4 && (
                    <p className="text-slate-300">
                      <span className="text-[#FF475E]">[+] BATTERY&nbsp;&nbsp;:</span>{" "}
                      <span className="font-semibold text-[#4ADE80]">{telemetry.battery}</span>
                    </p>
                  )}
                  {visibleTermLines >= 5 && (
                    <p className="text-slate-300">
                      <span className="text-[#FF475E]">[+] IP ADDR&nbsp;&nbsp;:</span>{" "}
                      <span className="font-semibold text-[#4ADE80]">{telemetry.ip}</span>
                    </p>
                  )}
                  {visibleTermLines >= 6 && (
                    <p className="text-slate-300">
                      <span className="text-[#FF475E]">[+] LOCATION :</span>{" "}
                      <span className="font-semibold text-[#4ADE80]">{telemetry.location}</span>
                    </p>
                  )}
                  {visibleTermLines >= 7 && (
                    <p className="pt-1 font-bold text-[#4ADE80] sm:pt-2">
                      [✓] ROOT ACCESS :{" "}
                      <span className="rounded bg-[#FF1E38]/20 px-1 py-0.5 text-white sm:px-1.5">
                        GRANTED [ROOT #]
                      </span>
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Cleanly Separated Enter CTA Below the Laptop Reflection */}
        <div
          className={`-mt-2 transition-all duration-300 sm:-mt-4 ${
            stage === "idle"
              ? "translate-y-0 opacity-100"
              : "pointer-events-none translate-y-3 opacity-0"
          }`}
        >
          <button
            type="button"
            onClick={triggerEnter}
            onMouseEnter={() => soundEngine.playHover()}
            className="group flex items-center gap-3.5 rounded-xl border border-[#38BDF8]/70 bg-[#080B14]/90 px-6 py-3 shadow-[0_0_38px_rgba(37,99,235,0.4),0_0_38px_rgba(255,30,56,0.28)] backdrop-blur-md transition-all duration-200 hover:scale-[1.04] hover:border-[#FF475E] hover:bg-[#0D101D] hover:shadow-[0_0_54px_rgba(56,189,248,0.55)] sm:px-8 sm:py-3.5"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#38BDF8]/60 bg-gradient-to-br from-[#2563EB]/25 to-[#FF1E38]/20 text-[#38BDF8] shadow-[0_0_16px_rgba(56,189,248,0.45)]">
              <Power className="h-4 w-4 animate-pulse" />
            </span>
            <span className="flex flex-col items-start text-left">
              <span className="whitespace-nowrap font-display text-xs font-bold tracking-[0.22em] text-white sm:text-sm">
                CLICK HERE TO ENTER
              </span>
              <span className="mt-0.5 font-mono text-[9px] tracking-[0.25em] text-[#60A5FA]">
                PRESS ENTER ↵
              </span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
