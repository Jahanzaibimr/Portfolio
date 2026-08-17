"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

type Node = { id: number; x: number; y: number; r: number; accent: boolean };

// Deterministic PRNG (mulberry32) - uses only integer/bitwise math, so it produces
// the exact same sequence on the server and in the browser. Math.sin/Math.random
// are NOT safe for this: they can differ by tiny fractions between environments,
// which is enough to break SSR hydration and make the graph reshuffle on load.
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

export default function NetworkGraph() {
  const { nodes, edges } = useMemo(() => {
    const rand = mulberry32(42);
    const count = 46;

    const generated: Node[] = Array.from({ length: count }).map((_, i) => {
      const angle = rand() * Math.PI * 2;
      const radius = 40 + rand() * 200;
      const rawX = 250 + Math.cos(angle) * radius * (0.6 + rand() * 0.5);
      const rawY = 220 + Math.sin(angle) * radius * (0.5 + rand() * 0.5);
      const rawR = 1.5 + rand() * 5;
      // Round to 2 decimals: tiny cross-platform floating point differences in
      // Math.cos/Math.sin (last few decimal digits) are enough to fail React's
      // exact-match hydration check, even though they're visually meaningless.
      const x = Math.round(rawX * 100) / 100;
      const y = Math.round(rawY * 100) / 100;
      const r = Math.round(rawR * 100) / 100;
      const accent = rand() > 0.86;
      return { id: i, x, y, r, accent };
    });

    const generatedEdges: { a: Node; b: Node }[] = [];
    generated.forEach((node, i) => {
      const next = generated[(i + 1) % generated.length];
      generatedEdges.push({ a: node, b: next });
      if (rand() > 0.7) {
        const otherIndex = Math.floor(rand() * generated.length);
        const other = generated[otherIndex];
        if (other.id !== node.id) generatedEdges.push({ a: node, b: other });
      }
    });

    return { nodes: generated, edges: generatedEdges };
  }, []);

  return (
    <svg viewBox="0 0 500 440" className="w-full h-full" aria-hidden="true">
      {edges.map((e, i) => (
        <line
          key={i}
          x1={e.a.x}
          y1={e.a.y}
          x2={e.b.x}
          y2={e.b.y}
          stroke="#f5f5f4"
          strokeOpacity={0.1}
          strokeWidth={1}
        />
      ))}
      {nodes.map((n) => (
        <motion.circle
          key={n.id}
          cx={n.x}
          cy={n.y}
          r={n.r}
          fill={n.accent ? "#ff2d4d" : "#f5f5f4"}
          style={{ transformOrigin: `${n.x}px ${n.y}px` }}
          initial={{ opacity: n.accent ? 0.9 : 0.55, scale: 1 }}
          animate={{
            opacity: n.accent ? [0.35, 1, 0.35] : [0.15, 0.7, 0.15],
            scale: [1, 1.6, 1],
          }}
          transition={{
            duration: 2 + (n.id % 4),
            repeat: Infinity,
            ease: "easeInOut",
            delay: (n.id % 7) * 0.3,
          }}
        />
      ))}
    </svg>
  );
}
