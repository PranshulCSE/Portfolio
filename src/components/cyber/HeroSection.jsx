"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { soundEngine } from "@/lib/soundEngine";
import CyberEmblem from "./CyberEmblem";

export default function HeroSection({ profile }) {
  const [slashActive, setSlashActive] = useState(false);
  const [photoGlitching, setPhotoGlitching] = useState(false);
  const [imageReady, setImageReady] = useState(false);
  const [revealSignal, setRevealSignal] = useState(0);
  const hasRequestedRevealRef = useRef(false);
  const avatarImgRef = useRef(null);
  const fullName = profile?.name || "Pranshul";
  const firstName = fullName.split(" ")[0].toUpperCase();
  const rolePrimary = (profile?.title || "MERN Stack Developer").toUpperCase();
  const rawAvatar = profile?.avatarUrl?.trim();
  const normalizedAvatar = rawAvatar
    ? rawAvatar.startsWith("/public/")
      ? rawAvatar.replace(/^\/public/, "")
      : rawAvatar
    : "";
  const avatarUrl = normalizedAvatar || "/images/portrait.png";
  const location = profile?.location || "Karnal, India";

  useEffect(() => {
    let tSlashOff = null;
    let tDock = null;

    const triggerSlash = () => {
      setSlashActive(true);
      soundEngine.playSlashReveal();

      hasRequestedRevealRef.current = true;
      setRevealSignal((n) => n + 1);

      tDock = setTimeout(() => {
        window.dispatchEvent(new CustomEvent("cyber:emblem-docked"));
      }, 950);

      tSlashOff = setTimeout(() => {
        setSlashActive(false);
      }, 1500);
    };

    const triggerPhotoReveal = () => {
      if (hasRequestedRevealRef.current) return;
      hasRequestedRevealRef.current = true;
      setRevealSignal((n) => n + 1);
    };

    // If Hero mounted without IntroGate active (e.g. client-side navigation back to "/"),
    // trigger the initial photo glitch once the intro check settles.
    const tMountReveal = setTimeout(() => {
      if (
        !hasRequestedRevealRef.current &&
        !document.querySelector('[data-cyber-intro="true"]')
      ) {
        hasRequestedRevealRef.current = true;
        setRevealSignal((n) => n + 1);
      }
    }, 140);

    // If the SSR-hydrated image already finished loading before React hydrated, mark ready immediately.
    if (avatarImgRef.current?.complete && avatarImgRef.current.naturalWidth > 0) {
      setImageReady(true);
    }

    // Safety fallback so initial glitch still runs even if onLoad doesn't fire.
    const tImgFallback = setTimeout(() => {
      setImageReady(true);
    }, 1000);

    window.addEventListener("cyber:intro-slash", triggerSlash);
    window.addEventListener("cyber:photo-glitch", triggerPhotoReveal);
    return () => {
      window.removeEventListener("cyber:intro-slash", triggerSlash);
      window.removeEventListener("cyber:photo-glitch", triggerPhotoReveal);
      if (tSlashOff) clearTimeout(tSlashOff);
      if (tDock) clearTimeout(tDock);
      clearTimeout(tMountReveal);
      clearTimeout(tImgFallback);
    };
  }, []);

  useEffect(() => {
    if (revealSignal === 0 || !imageReady) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    setPhotoGlitching(true);
    const tGlitchOff = setTimeout(() => {
      setPhotoGlitching(false);
    }, 1350);

    return () => clearTimeout(tGlitchOff);
  }, [revealSignal, imageReady]);

  return (
    <section className="cyber-grid-bg relative min-h-screen border-b border-white/[0.08] pt-14">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_36%,rgba(37,99,235,0.18),transparent_48%),radial-gradient(circle_at_80%_28%,rgba(255,30,56,0.14),transparent_46%),radial-gradient(circle_at_60%_85%,rgba(56,189,248,0.08),transparent_42%)]" />

      <div className="relative mx-auto grid min-h-[calc(100vh-3.5rem)] max-w-[1440px] grid-cols-1 lg:grid-cols-12">
        {/* Left Column */}
        <div className="relative flex flex-col justify-between border-b border-white/[0.08] px-6 py-12 sm:px-12 sm:py-16 lg:col-span-7 lg:border-b-0 lg:border-r lg:py-20">
          <span className="pointer-events-none absolute -bottom-2 -right-2 hidden font-mono text-xs text-slate-600 lg:block">
            +
          </span>

          <div className="max-w-xl space-y-5 pt-4">
            <p className="text-justify font-sans text-base leading-relaxed text-slate-300 sm:text-lg">
              I build{" "}
              <span className="inline-block rounded border border-[#38BDF8]/55 bg-[#2563EB]/15 px-2 py-0.5 font-mono text-sm font-semibold text-[#60A5FA]">
                &lt;AI/&gt;
              </span>{" "}
              - powered tools and{" "}
              <span className="inline-block rounded border border-[#FF1E38]/55 bg-[#FF1E38]/12 px-2 py-0.5 font-mono text-sm font-semibold text-[#FF475E]">
                &lt;MERN/&gt;
              </span>{" "}
              experiences — turning ideas into systems that feel alive.
            </p>
            <p className="text-justify font-sans text-sm leading-relaxed text-slate-400 sm:text-base">
              {profile?.tagline ||
                "I experiment, iterate, and build scalable full-stack apps until the impossible starts looking production-ready."}
            </p>
          </div>

          <div className="my-10 space-y-5 lg:my-0">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded bg-gradient-to-r from-[#2563EB] to-[#E61932] px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-[0.14em] text-white shadow-[0_0_24px_rgba(37,99,235,0.35),0_0_24px_rgba(255,30,56,0.28)]">
                {rolePrimary}
              </span>
              <span className="rounded border border-[#38BDF8]/55 bg-[#2563EB]/12 px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-[0.14em] text-[#60A5FA]">
                AI-INTEGRATED FULL-STACK
              </span>
            </div>

            <div className="relative pt-1">
              {slashActive && (
                <div className="pointer-events-none absolute -top-2 left-0 z-30 animate-emblem-slash">
                  <CyberEmblem className="h-14 w-14 text-[#FF1E38] drop-shadow-[0_0_26px_rgba(255,30,56,0.95)] sm:h-20 sm:w-20" />
                </div>
              )}
              <h1
                onMouseEnter={() => soundEngine.playHover()}
                className={`hero-glitch-name select-none font-display text-[clamp(3.6rem,11vw,8.25rem)] font-bold leading-[0.88] tracking-tight text-white ${
                  slashActive ? "slash-active" : ""
                }`}
              >
                {firstName}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 font-mono text-xs tracking-[0.18em] text-slate-400">
              <span className="text-[#38BDF8]">✦</span>
              <span>2X MCA CLASS TOPPER · 9.20 CGPA</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5 font-mono text-[11px] tracking-[0.18em] text-slate-500">
            <span>28°36&apos;50.0&quot;N 77°12&apos;32.0&quot;E // {location.toUpperCase()}</span>
            <div className="flex items-center gap-4 text-slate-400">
              <span>{profile?.stats?.problemsSolved || "350+"} DSA</span>
              <span className="text-[#38BDF8]">/</span>
              <span>{profile?.stats?.streak || "100-DAY STREAK"}</span>
            </div>
          </div>
        </div>

        {/* Right Column — Dual-Tone Blue + Red Portrait Frame */}
        <div className="relative flex flex-col items-center justify-center px-6 py-12 sm:px-12 lg:col-span-5 lg:py-16">
          <div className="relative w-full max-w-[390px]">
            <div className="pointer-events-none absolute -inset-4 rounded-2xl bg-[radial-gradient(circle_at_15%_15%,rgba(37,99,235,0.22),transparent_55%),radial-gradient(circle_at_85%_85%,rgba(255,30,56,0.2),transparent_55%)] blur-xl" />
            <span
              className={`pointer-events-none absolute -left-2 -top-2 h-5 w-5 border-l-2 border-t-2 border-[#38BDF8] transition-transform duration-300 ${
                photoGlitching ? "-translate-x-1 -translate-y-1 shadow-[0_0_12px_rgba(56,189,248,0.85)]" : ""
              }`}
            />
            <span
              className={`pointer-events-none absolute -right-2 -top-2 h-5 w-5 border-r-2 border-t-2 border-[#FF1E38] transition-transform duration-300 ${
                photoGlitching ? "translate-x-1 -translate-y-1 shadow-[0_0_12px_rgba(255,30,56,0.85)]" : ""
              }`}
            />
            <span
              className={`pointer-events-none absolute -bottom-2 -left-2 h-5 w-5 border-b-2 border-l-2 border-[#38BDF8] transition-transform duration-300 ${
                photoGlitching ? "-translate-x-1 translate-y-1 shadow-[0_0_12px_rgba(56,189,248,0.85)]" : ""
              }`}
            />
            <span
              className={`pointer-events-none absolute -bottom-2 -right-2 h-5 w-5 border-b-2 border-r-2 border-[#FF1E38] transition-transform duration-300 ${
                photoGlitching ? "translate-x-1 translate-y-1 shadow-[0_0_12px_rgba(255,30,56,0.85)]" : ""
              }`}
            />

            <div
              className={`relative aspect-[3/4] w-full overflow-hidden border bg-[#070709] transition-all duration-300 ${
                photoGlitching
                  ? "border-[#38BDF8]/70 shadow-[0_0_28px_rgba(56,189,248,0.28),0_0_28px_rgba(255,30,56,0.24)]"
                  : "border-white/15"
              }`}
            >
              <Image
                ref={avatarImgRef}
                src={avatarUrl}
                alt={fullName}
                fill
                sizes="(max-width: 1024px) 90vw, 400px"
                onLoad={() => setImageReady(true)}
                onError={() => setImageReady(true)}
                className={`object-cover object-top contrast-110 transition-transform duration-700 hover:scale-[1.03] ${
                  photoGlitching ? "portrait-glitch-base" : ""
                }`}
                priority
              />

              {photoGlitching && (
                <div
                  key={revealSignal}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
                >
                  {/* Cyber-Blue RGB Channel Split */}
                  <div className="portrait-glitch-cyan isolate absolute inset-0 mix-blend-screen">
                    <Image
                      src={avatarUrl}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 90vw, 400px"
                      className="object-cover object-top brightness-110 contrast-150 grayscale"
                      priority
                    />
                    <div className="absolute inset-0 bg-[#38BDF8] mix-blend-multiply" />
                  </div>

                  {/* Crimson-Red RGB Channel Split */}
                  <div className="portrait-glitch-crimson isolate absolute inset-0 mix-blend-screen">
                    <Image
                      src={avatarUrl}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 90vw, 400px"
                      className="object-cover object-top brightness-110 contrast-150 grayscale"
                      priority
                    />
                    <div className="absolute inset-0 bg-[#FF1E38] mix-blend-multiply" />
                  </div>

                  {/* High-Contrast Horizontal Tear Band */}
                  <div className="portrait-glitch-tear absolute inset-0">
                    <Image
                      src={avatarUrl}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 90vw, 400px"
                      className="object-cover object-top brightness-125 contrast-200 saturate-150"
                      priority
                    />
                  </div>

                  {/* CRT Scanline Flash & Dual-Tone Signal-Lock Sweep Beam */}
                  <div className="crt-scanlines portrait-scanlines-flash absolute inset-0" />
                  <div className="portrait-scan-beam absolute inset-x-0 h-[3px] bg-gradient-to-r from-[#38BDF8] via-white to-[#FF1E38] shadow-[0_0_16px_rgba(56,189,248,0.9),0_0_20px_rgba(255,30,56,0.9)]" />
                </div>
              )}

              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(37,99,235,0.16)_0%,transparent_45%,rgba(255,30,56,0.16)_100%)]" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050506] via-[#050506]/50 to-transparent" />

              <div className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2">
                <span className="inline-flex items-center gap-2 rounded border border-[#38BDF8]/65 bg-[#050506]/90 px-4 py-1.5 font-mono text-xs font-bold tracking-[0.2em] text-white shadow-[0_0_20px_rgba(37,99,235,0.28)] backdrop-blur">
                  <span className="text-[#38BDF8]">01</span>
                  <span className="text-slate-500">//</span>
                  <span className="text-[#FF475E]">DEV</span>
                </span>
              </div>
            </div>
          </div>

          <a
            href="#manifesto"
            onClick={() => soundEngine.playClick()}
            className="mt-8 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.25em] text-slate-400 transition-colors hover:text-[#60A5FA] lg:absolute lg:bottom-8 lg:right-8"
          >
            <span>SCROLL DOWN</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#38BDF8]" />
          </a>
        </div>
      </div>
    </section>
  );
}
