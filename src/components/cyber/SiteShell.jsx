"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CustomCursor from "./CustomCursor";
import IntroGate from "./IntroGate";
import SiteHeader from "./SiteHeader";
import ScrollGauge from "./ScrollGauge";
import SiteFooter from "./SiteFooter";
import AskWidget from "./AskWidget";

gsap.registerPlugin(ScrollTrigger);

export default function SiteShell({ profile, children }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [introKey, setIntroKey] = useState(0);
  const [showIntro, setShowIntro] = useState(isHome);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const handleReplayIntro = () => {
    if (typeof window !== "undefined") {
      sessionStorage.removeItem("cyber_intro_seen_v2");
    }
    setIntroKey((k) => k + 1);
    setShowIntro(true);
  };

  const handleIntroComplete = (opts) => {
    setShowIntro(false);
    if (typeof window !== "undefined") {
      if (opts?.withSlash) {
        setTimeout(() => {
          window.dispatchEvent(new CustomEvent("cyber:intro-slash"));
        }, 120);
      } else {
        setTimeout(() => {
          window.dispatchEvent(new CustomEvent("cyber:photo-glitch"));
        }, 80);
      }
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-[#050506] text-white">
      <CustomCursor />
      {showIntro && (
        <IntroGate
          key={introKey}
          profile={profile}
          onComplete={handleIntroComplete}
        />
      )}
      <SiteHeader profile={profile} onReplayIntro={handleReplayIntro} />
      <ScrollGauge />
      <main className="flex-1">{children}</main>
      <SiteFooter profile={profile} />
      <AskWidget profile={profile} />
    </div>
  );
}
