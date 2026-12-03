"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/[]*-+?#$";

/**
 * Scramble/decode text animation triggered when entering the viewport (or on hover).
 */
export default function ScrambleText({
  text = "",
  className = "",
  as: Tag = "span",
  duration = 650,
  replayOnHover = false,
}) {
  const [display, setDisplay] = useState(text);
  const elRef = useRef(null);
  const hasPlayed = useRef(false);
  const rafRef = useRef(null);

  const runScramble = () => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(text);
      return;
    }

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const start = performance.now();
    const len = text.length;

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      const revealedCount = Math.floor(progress * len);

      let out = "";
      for (let i = 0; i < len; i++) {
        const ch = text[i];
        if (ch === " " || ch === "\n") {
          out += ch;
        } else if (i < revealedCount) {
          out += ch;
        } else {
          out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }
      setDisplay(out);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setDisplay(text);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    setDisplay(text);
    const node = elRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !hasPlayed.current) {
            hasPlayed.current = true;
            runScramble();
            observer.disconnect();
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return (
    <Tag
      ref={elRef}
      className={className}
      onMouseEnter={replayOnHover ? runScramble : undefined}
    >
      {display}
    </Tag>
  );
}
