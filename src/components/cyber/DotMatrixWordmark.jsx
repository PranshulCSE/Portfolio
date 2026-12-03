"use client";

import { useEffect, useRef } from "react";

export default function DotMatrixWordmark({ text = "PORTFOLIO/PRANSHUL" }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dots = [];
    let rafId = null;
    const mouse = { x: -9999, y: -9999, active: false };
    let width = 0;
    let height = 0;

    const buildDots = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(320, Math.floor(rect.width));
      height = Math.max(100, Math.min(200, Math.floor(width * 0.145)));

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const off = document.createElement("canvas");
      off.width = width;
      off.height = height;
      const octx = off.getContext("2d");
      if (!octx) return;

      octx.clearRect(0, 0, width, height);
      let fontSize = Math.floor(height * 0.85);
      octx.font = `800 ${fontSize}px "Chakra Petch", "Space Grotesk", sans-serif`;
      let measured = octx.measureText(text).width;
      if (measured > width * 0.96) {
        fontSize = Math.floor(fontSize * ((width * 0.96) / measured));
      }
      octx.font = `800 ${fontSize}px "Chakra Petch", "Space Grotesk", sans-serif`;
      octx.fillStyle = "#000000";
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      octx.fillText(text, width / 2, height / 2 + 2);

      const img = octx.getImageData(0, 0, width, height).data;
      const step = width < 640 ? 5 : width < 1024 ? 6 : 7;
      const nextDots = [];

      for (let y = Math.floor(step / 2); y < height; y += step) {
        for (let x = Math.floor(step / 2); x < width; x += step) {
          const alpha = img[(y * width + x) * 4 + 3];
          if (alpha > 110) {
            nextDots.push({
              ox: x,
              oy: y,
              x,
              y,
              vx: 0,
              vy: 0,
              r: width < 640 ? 1.65 : 2.15,
            });
          }
        }
      }
      dots = nextDots;
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const radius = 85;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        if (mouse.active) {
          const dx = d.x - mouse.x;
          const dy = d.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < radius && dist > 0.01) {
            const force = ((radius - dist) / radius) * 3.4;
            d.vx += (dx / dist) * force;
            d.vy += (dy / dist) * force;
          }
        }

        d.vx += (d.ox - d.x) * 0.12;
        d.vy += (d.oy - d.y) * 0.12;
        d.vx *= 0.78;
        d.vy *= 0.78;
        d.x += d.vx;
        d.y += d.vy;

        const disp = Math.hypot(d.x - d.ox, d.y - d.oy);
        const ratio = width > 0 ? d.ox / width : 0.5;
        if (disp > 2) {
          ctx.fillStyle = "#FFFFFF";
        } else if (ratio < 0.45) {
          ctx.fillStyle = "#38BDF8";
        } else if (ratio > 0.55) {
          ctx.fillStyle = "#FF3B52";
        } else {
          ctx.fillStyle = "#818CF8";
        }
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r + Math.min(0.8, disp * 0.04), 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    buildDots();
    rafId = requestAnimationFrame(render);

    const onResize = () => buildDots();
    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };
    const onLeave = () => {
      mouse.active = false;
    };

    window.addEventListener("resize", onResize);
    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("resize", onResize);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [text]);

  return (
    <div ref={containerRef} className="w-full select-none overflow-hidden pt-4">
      <canvas ref={canvasRef} className="block w-full" aria-label={text} />
    </div>
  );
}
