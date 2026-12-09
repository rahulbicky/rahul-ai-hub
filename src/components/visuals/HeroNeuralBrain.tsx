"use client";

import { motion, useReducedMotion } from "framer-motion";

interface BrainNode {
  id: string;
  x: number;
  y: number;
  r: number;
}

const NODES: BrainNode[] = [
  { id: "b1", x: 96, y: 58, r: 3.5 },
  { id: "b2", x: 146, y: 40, r: 4.5 },
  { id: "b3", x: 202, y: 44, r: 4.5 },
  { id: "b4", x: 252, y: 72, r: 3.5 },
  { id: "b5", x: 64, y: 108, r: 4 },
  { id: "b6", x: 124, y: 94, r: 5 },
  { id: "b7", x: 178, y: 90, r: 5.5 },
  { id: "b8", x: 234, y: 104, r: 4.5 },
  { id: "b9", x: 278, y: 126, r: 3.5 },
  { id: "b10", x: 58, y: 162, r: 3.5 },
  { id: "b11", x: 114, y: 150, r: 5 },
  { id: "b12", x: 172, y: 148, r: 6 },
  { id: "b13", x: 228, y: 156, r: 5 },
  { id: "b14", x: 274, y: 176, r: 3.5 },
  { id: "b15", x: 94, y: 204, r: 4 },
  { id: "b16", x: 148, y: 202, r: 4.5 },
  { id: "b17", x: 206, y: 206, r: 4.5 },
  { id: "b18", x: 174, y: 248, r: 4 },
];

const EDGES: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [2, 3],
  [0, 4],
  [0, 5],
  [1, 5],
  [1, 6],
  [2, 6],
  [2, 7],
  [3, 7],
  [3, 8],
  [4, 5],
  [5, 6],
  [6, 7],
  [7, 8],
  [4, 9],
  [4, 10],
  [5, 10],
  [5, 11],
  [6, 11],
  [6, 12],
  [7, 12],
  [7, 13],
  [8, 13],
  [9, 10],
  [10, 11],
  [11, 12],
  [12, 13],
  [9, 14],
  [10, 14],
  [10, 15],
  [11, 15],
  [11, 16],
  [12, 16],
  [14, 15],
  [15, 16],
  [15, 17],
  [16, 17],
];

/**
 * Subtle animated neural network brain SVG positioned behind and slightly left
 * of the hero portrait, matching the reference composition.
 */
export function HeroNeuralBrain() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 320 290"
      aria-hidden="true"
      className="pointer-events-none h-full w-full select-none"
    >
      <defs>
        <radialGradient id="heroBrainGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF7900" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#FF7900" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Subtle circuit traces below the brain stem */}
      <g stroke="#FF7900" strokeOpacity="0.22" strokeWidth="1" fill="none">
        <path d="M174 248 L174 272 L138 272" />
        <path d="M148 202 L120 232 L92 232" />
        <path d="M206 206 L232 236 L260 236" />
      </g>

      <g stroke="#FF7900" strokeOpacity="0.26" strokeWidth="1.1">
        {EDGES.map(([a, b], i) => {
          const from = NODES[a];
          const to = NODES[b];
          return (
            <motion.line
              key={`${from.id}-${to.id}`}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              initial={false}
              animate={
                shouldReduceMotion
                  ? undefined
                  : { strokeOpacity: [0.16, 0.52, 0.16] }
              }
              transition={{
                duration: 3.4,
                repeat: Infinity,
                delay: (i % 7) * 0.3,
                ease: "easeInOut",
              }}
            />
          );
        })}
      </g>

      <g>
        {NODES.map((node, i) => (
          <g key={node.id}>
            <circle
              cx={node.x}
              cy={node.y}
              r={node.r * 3}
              fill="url(#heroBrainGlow)"
              opacity={0.45}
            />
            <motion.circle
              cx={node.x}
              cy={node.y}
              r={node.r}
              fill="#FF7900"
              initial={false}
              animate={
                shouldReduceMotion
                  ? undefined
                  : { opacity: [0.6, 1, 0.6], scale: [0.92, 1.15, 0.92] }
              }
              transition={{
                duration: 2.8,
                repeat: Infinity,
                delay: (i % 5) * 0.35,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: `${node.x}px ${node.y}px` }}
            />
          </g>
        ))}
      </g>
    </svg>
  );
}
