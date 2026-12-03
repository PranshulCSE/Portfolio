"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Custom Crimson Red crosshair/ring cursor for desktop pointer devices.
 * Automatically flips to dark ink over inverted Crimson surface sections.
 */
export default function CustomCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [onAccentSurface, setOnAccentSurface] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isFine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFine || reduce) return;

    setEnabled(true);
    document.body.classList.add("cyber-cursor-active");

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: pos.x, y: pos.y };
    let rafId = null;

    const onMove = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target;
      if (target && target.closest) {
        const interactive = target.closest(
          'a, button, [role="button"], input, textarea, select, [data-cursor="pointer"]'
        );
        setHovering(Boolean(interactive));
        const accentSection = target.closest('[data-surface="accent"]');
        setOnAccentSurface(Boolean(accentSection));
      }
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    const loop = () => {
      ring.x += (pos.x - ring.x) * 0.18;
      ring.y += (pos.y - ring.y) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    rafId = requestAnimationFrame(loop);

    return () => {
      document.body.classList.remove("cyber-cursor-active");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  const sizeClass = pressed ? "h-6 w-6" : hovering ? "h-12 w-12" : "h-9 w-9";
  const ringColors = onAccentSurface
    ? "border-[#050506]/90 bg-[#050506]/10"
    : hovering
    ? "border-[#38BDF8] bg-[#2563EB]/14 shadow-[0_0_18px_rgba(56,189,248,0.5)]"
    : "border-[#38BDF8]/80 bg-transparent";
  const dotColors = onAccentSurface
    ? "bg-[#050506]"
    : "bg-[#FF1E38] shadow-[0_0_10px_#FF1E38]";

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]">
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 rounded-full border transition-[width,height,border-color,background-color] duration-150 ${sizeClass} ${ringColors}`}
      />
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 h-1.5 w-1.5 rounded-full transition-colors duration-150 ${dotColors}`}
      />
    </div>
  );
}
