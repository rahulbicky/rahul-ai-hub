"use client";

import { motion, useReducedMotion } from "framer-motion";

interface NodePoint {
  id: string;
  x: number;
  y: number;
  r: number;
}

const BRAIN_NODES: NodePoint[] = [
  // Top & frontal cortex arc
  { id: "n1", x: 105, y: 68, r: 4 },
  { id: "n2", x: 155, y: 46, r: 5 },
  { id: "n3", x: 210, y: 48, r: 5 },
  { id: "n4", x: 262, y: 74, r: 4.5 },
  // Upper-mid layer
  { id: "n5", x: 74, y: 118, r: 4.5 },
  { id: "n6", x: 132, y: 104, r: 5.5 },
  { id: "n7", x: 186, y: 98, r: 6 },
  { id: "n8", x: 242, y: 112, r: 5 },
  { id: "n9", x: 294, y: 132, r: 4 },
  // Core synaptic hub
  { id: "n10", x: 66, y: 174, r: 4 },
  { id: "n11", x: 122, y: 164, r: 5.5 },
  { id: "n12", x: 182, y: 160, r: 6.5 },
  { id: "n13", x: 238, y: 168, r: 5.5 },
  { id: "n14", x: 292, y: 186, r: 4 },
  // Lower temporal & stem
  { id: "n15", x: 96, y: 224, r: 4.5 },
  { id: "n16", x: 154, y: 222, r: 5 },
  { id: "n17", x: 214, y: 224, r: 5 },
  { id: "n18", x: 262, y: 236, r: 4 },
  { id: "n19", x: 182, y: 274, r: 4.5 },
];

const BRAIN_EDGES: Array<[number, number]> = [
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
  [12, 17],
  [13, 17],
  [14, 15],
  [15, 16],
  [16, 17],
  [15, 18],
  [16, 18],
];

/**
 * Animated neural network brain SVG with pulsing synaptic pathways.
 */
export function NeuralBrain() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 360 320"
      aria-hidden="true"
      className="pointer-events-none h-full w-full select-none"
    >
      <defs>
        <radialGradient id="brainNodeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF7900" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#FF7900" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g stroke="#FF7900" strokeOpacity="0.2" strokeWidth="1.15">
        {BRAIN_EDGES.map(([fromIdx, toIdx], index) => {
          const from = BRAIN_NODES[fromIdx];
          const to = BRAIN_NODES[toIdx];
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
                  : {
                      strokeOpacity: [0.12, 0.48, 0.12],
                    }
              }
              transition={{
                duration: 3.4,
                repeat: Infinity,
                delay: (index % 8) * 0.28,
                ease: "easeInOut",
              }}
            />
          );
        })}
      </g>

      <g>
        {BRAIN_NODES.map((node, index) => (
          <g key={node.id}>
            <circle
              cx={node.x}
              cy={node.y}
              r={node.r * 3}
              fill="url(#brainNodeGlow)"
              opacity={0.4}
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
                  : {
                      opacity: [0.5, 1, 0.5],
                      scale: [0.92, 1.18, 0.92],
                    }
              }
              transition={{
                duration: 2.6,
                repeat: Infinity,
                delay: (index % 6) * 0.35,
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
