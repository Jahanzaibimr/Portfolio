"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

type Dot = {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  col: number;
  row: number;
  accent: boolean;
};

function mulberry32(seed: number) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function NetworkField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const isInteractive = isFinePointer && !prefersReducedMotion;

    const isLight = resolvedTheme === "light";
    const dotColor = isLight ? "10, 10, 10" : "245, 245, 244";
    const accentColor = isLight ? "224, 23, 59" : "255, 45, 77";

    let width = window.innerWidth;
    let height = document.documentElement.scrollHeight;
    let dots: Dot[] = [];
    let gridCols = 0;
    const spacing = width < 640 ? 64 : 84;
    const mouse = { x: -9999, y: -9999 };
    const influenceRadius = 130;
    const maxPush = 14;

    const rand = mulberry32(7);

    function buildGrid() {
      dots = [];
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      gridCols = cols;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const baseX = c * spacing;
          const baseY = r * spacing;
          const accent = rand() > 0.9;
          dots.push({ baseX, baseY, x: baseX, y: baseY, vx: 0, vy: 0, col: c, row: r, accent });
        }
      }
    }

    function resize() {
      width = window.innerWidth;
      height = document.documentElement.scrollHeight;
      canvas!.width = width;
      canvas!.height = height;
      buildGrid();
    }

    resize();
    window.addEventListener("resize", resize);

    let scrollY = window.scrollY;
    function handleScroll() {
      scrollY = window.scrollY;
    }
    window.addEventListener("scroll", handleScroll, { passive: true });

    function handlePointerMove(e: PointerEvent) {
      mouse.x = e.clientX;
      mouse.y = e.clientY + scrollY;
    }
    function handlePointerLeave() {
      mouse.x = -9999;
      mouse.y = -9999;
    }
    if (isInteractive) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      window.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    }

    let rafId: number;
    let staticFrameDrawn = false;

    function tick() {
      if (isInteractive || !staticFrameDrawn) {
        ctx!.clearRect(0, 0, width, height);

        for (const dot of dots) {
          const dx = dot.baseX - mouse.x;
          const dy = dot.baseY - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          let targetX = dot.baseX;
          let targetY = dot.baseY;

          if (dist < influenceRadius && isInteractive) {
            const force = (1 - dist / influenceRadius) * maxPush;
            const angle = Math.atan2(dy, dx);
            targetX = dot.baseX + Math.cos(angle) * force;
            targetY = dot.baseY + Math.sin(angle) * force;
          }

          dot.vx += (targetX - dot.x) * 0.12;
          dot.vy += (targetY - dot.y) * 0.12;
          dot.vx *= 0.72;
          dot.vy *= 0.72;
          dot.x += dot.vx;
          dot.y += dot.vy;
        }

        // Sparse connecting lines to nearby grid neighbors — network feel
        for (const dot of dots) {
          const distFromMouse = Math.hypot(dot.baseX - mouse.x, dot.baseY - mouse.y);
          if (distFromMouse > influenceRadius * 1.5) continue;

          for (let dr = 0; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
              if (dr === 0 && dc <= 0) continue;
              const neighborIndex = (dot.row + dr) * gridCols + (dot.col + dc);
              const other = dots[neighborIndex];
              if (!other || other.row !== dot.row + dr || other.col !== dot.col + dc) continue;

              const d = Math.hypot(dot.x - other.x, dot.y - other.y);
              if (d < spacing * 1.5) {
                const alpha = (1 - d / (spacing * 1.5)) * 0.18;
                ctx!.beginPath();
                ctx!.moveTo(dot.x, dot.y);
                ctx!.lineTo(other.x, other.y);
                ctx!.strokeStyle = `rgba(${dotColor}, ${alpha})`;
                ctx!.lineWidth = 0.6;
                ctx!.stroke();
              }
            }
          }
        }

        for (const dot of dots) {
          const distFromMouse = Math.hypot(dot.baseX - mouse.x, dot.baseY - mouse.y);
          const push = Math.min(distFromMouse < influenceRadius ? 1 - distFromMouse / influenceRadius : 0, 1);
          const baseAlpha = dot.accent ? 0.35 : 0.14;
          const alpha = baseAlpha + push * 0.5;
          const size = (dot.accent ? 1.6 : 1.1) + push * 1.4;
          const color = dot.accent ? accentColor : dotColor;

          ctx!.beginPath();
          ctx!.arc(dot.x, dot.y, size, 0, Math.PI * 2);
          ctx!.fillStyle = `rgba(${color}, ${alpha})`;
          ctx!.fill();
        }

        if (!isInteractive) staticFrameDrawn = true;
      }

      if (isInteractive || !staticFrameDrawn) {
        rafId = requestAnimationFrame(tick);
      }
    }

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [resolvedTheme]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed top-0 left-0 w-full h-full z-0"
      aria-hidden="true"
    />
  );
}
