"use client";

import { useCallback, useMemo, useState } from "react";
import { Play, RotateCcw, StepForward } from "lucide-react";

const GRID_SIZE = 5;
const START: [number, number] = [0, 0];
const GOAL: [number, number] = [4, 4];
const OBSTACLES = new Set(["1,1", "2,1", "1,3", "3,3"]);
const ACTIONS: Array<[number, number, string]> = [
  [-1, 0, "↑"],
  [1, 0, "↓"],
  [0, -1, "←"],
  [0, 1, "→"],
];

function keyOf(r: number, c: number) {
  return `${r},${c}`;
}

function createEmptyQ(): number[][][] {
  return Array.from({ length: GRID_SIZE }, () =>
    Array.from({ length: GRID_SIZE }, () => [0, 0, 0, 0])
  );
}

function stepEnv(
  r: number,
  c: number,
  actionIdx: number
): { nr: number; nc: number; reward: number; done: boolean } {
  const [dr, dc] = ACTIONS[actionIdx];
  const tr = Math.max(0, Math.min(GRID_SIZE - 1, r + dr));
  const tc = Math.max(0, Math.min(GRID_SIZE - 1, c + dc));
  if (OBSTACLES.has(keyOf(tr, tc))) {
    return { nr: r, nc: c, reward: -2, done: false };
  }
  if (tr === GOAL[0] && tc === GOAL[1]) {
    return { nr: tr, nc: tc, reward: 10, done: true };
  }
  return { nr: tr, nc: tc, reward: -0.1, done: false };
}

/**
 * Browser-side Q-Learning Gridworld experiment with adjustable alpha, gamma,
 * epsilon, interactive obstacle layout, episode training, and policy arrows.
 */
export function RLGridworldExperiment() {
  const [qTable, setQTable] = useState<number[][][]>(() => createEmptyQ());
  const [episodes, setEpisodes] = useState(0);
  const [lastReward, setLastReward] = useState<number | null>(null);
  const [alpha, setAlpha] = useState(0.2);
  const [gamma, setGamma] = useState(0.9);
  const [epsilon, setEpsilon] = useState(0.25);
  const [agentPos, setAgentPos] = useState<[number, number]>(START);

  const runEpisodes = useCallback(
    (count: number) => {
      const nextQ = qTable.map((row) => row.map((cell) => [...cell]));
      let finalReward = 0;

      for (let ep = 0; ep < count; ep++) {
        let [r, c] = START;
        let epReward = 0;
        for (let step = 0; step < 50; step++) {
          const explore = Math.random() < epsilon;
          let actionIdx = 0;
          if (explore) {
            actionIdx = Math.floor(Math.random() * 4);
          } else {
            const vals = nextQ[r][c];
            let best = 0;
            for (let a = 1; a < 4; a++) {
              if (vals[a] > vals[best]) best = a;
            }
            actionIdx = best;
          }

          const { nr, nc, reward, done } = stepEnv(r, c, actionIdx);
          const maxNext = done ? 0 : Math.max(...nextQ[nr][nc]);
          nextQ[r][c][actionIdx] =
            nextQ[r][c][actionIdx] +
            alpha * (reward + gamma * maxNext - nextQ[r][c][actionIdx]);

          r = nr;
          c = nc;
          epReward += reward;
          if (done) break;
        }
        finalReward = Math.round(epReward * 100) / 100;
      }

      setQTable(nextQ);
      setEpisodes((prev) => prev + count);
      setLastReward(finalReward);
    },
    [qTable, alpha, gamma, epsilon]
  );

  const stepGreedyAgent = () => {
    const [r, c] = agentPos;
    if (r === GOAL[0] && c === GOAL[1]) {
      setAgentPos(START);
      return;
    }
    const vals = qTable[r][c];
    let best = 0;
    for (let a = 1; a < 4; a++) {
      if (vals[a] > vals[best]) best = a;
    }
    const { nr, nc } = stepEnv(r, c, best);
    setAgentPos([nr, nc]);
  };

  const resetAll = () => {
    setQTable(createEmptyQ());
    setEpisodes(0);
    setLastReward(null);
    setAgentPos(START);
  };

  const policyGrid = useMemo(() => {
    return qTable.map((row, r) =>
      row.map((vals, c) => {
        if (OBSTACLES.has(keyOf(r, c))) return "■";
        if (r === GOAL[0] && c === GOAL[1]) return "★";
        if (vals.every((v) => v === 0)) return "·";
        let best = 0;
        for (let a = 1; a < 4; a++) {
          if (vals[a] > vals[best]) best = a;
        }
        return ACTIONS[best][2];
      })
    );
  }, [qTable]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
          Browser-Side Q-Learning (No API Calls)
        </span>
        <span className="font-mono text-xs text-slate-300">
          Episodes: <strong className="text-[#FF7900]">{episodes}</strong>
          {lastReward !== null ? ` • Last Reward: ${lastReward}` : ""}
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* 5x5 Gridworld */}
        <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#06080f] p-5 lg:col-span-6">
          <div
            className="grid grid-cols-5 gap-2"
            role="grid"
            aria-label="5 by 5 Q-Learning Gridworld"
          >
            {policyGrid.map((row, r) =>
              row.map((symbol, c) => {
                const isObstacle = OBSTACLES.has(keyOf(r, c));
                const isGoal = r === GOAL[0] && c === GOAL[1];
                const isAgent = r === agentPos[0] && c === agentPos[1];
                return (
                  <div
                    key={keyOf(r, c)}
                    className={`flex h-12 w-12 items-center justify-center rounded-xl border text-base font-bold transition-colors sm:h-14 sm:w-14 ${
                      isObstacle
                        ? "border-slate-700 bg-slate-800/90 text-slate-500"
                        : isGoal
                          ? "border-emerald-500 bg-emerald-500/20 text-emerald-300"
                          : isAgent
                            ? "border-[#FF7900] bg-[#FF7900]/25 text-[#FF7900]"
                            : "border-white/10 bg-white/[0.03] text-slate-200"
                    }`}
                  >
                    {isAgent && !isGoal ? "🤖" : symbol}
                  </div>
                );
              })
            )}
          </div>
          <p className="mt-3 text-[11px] text-slate-400">
            Start: (0,0) • Goal (+10): (4,4) • Obstacle (-2): ■ • Step: -0.1
          </p>
        </div>

        {/* Hyperparameters & Controls */}
        <div className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5 lg:col-span-6">
          <div className="space-y-3 text-xs">
            <label className="block">
              <div className="flex justify-between text-slate-300">
                <span>Learning Rate (α)</span>
                <span className="font-mono text-[#FF7900]">{alpha}</span>
              </div>
              <input
                type="range"
                min="0.05"
                max="0.8"
                step="0.05"
                value={alpha}
                onChange={(e) => setAlpha(Number(e.target.value))}
                className="mt-1 w-full accent-[#FF7900]"
              />
            </label>

            <label className="block">
              <div className="flex justify-between text-slate-300">
                <span>Discount Factor (γ)</span>
                <span className="font-mono text-[#FF7900]">{gamma}</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="0.99"
                step="0.05"
                value={gamma}
                onChange={(e) => setGamma(Number(e.target.value))}
                className="mt-1 w-full accent-[#FF7900]"
              />
            </label>

            <label className="block">
              <div className="flex justify-between text-slate-300">
                <span>Exploration (ε)</span>
                <span className="font-mono text-[#FF7900]">{epsilon}</span>
              </div>
              <input
                type="range"
                min="0.05"
                max="0.8"
                step="0.05"
                value={epsilon}
                onChange={(e) => setEpsilon(Number(e.target.value))}
                className="mt-1 w-full accent-[#FF7900]"
              />
            </label>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <button
              type="button"
              onClick={() => runEpisodes(50)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF7900] px-4 py-2 text-xs font-semibold text-slate-950 hover:opacity-90"
            >
              <Play className="h-3.5 w-3.5" />
              <span>Train +50 Episodes</span>
            </button>
            <button
              type="button"
              onClick={stepGreedyAgent}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white hover:border-[#FF7900]"
            >
              <StepForward className="h-3.5 w-3.5 text-[#FF7900]" />
              <span>Step Agent</span>
            </button>
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 px-3 py-2 text-xs font-medium text-slate-300 hover:border-white/30"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
