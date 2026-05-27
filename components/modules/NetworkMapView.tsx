"use client";

import { useMemo, useState } from "react";
import { Globe, Users, Zap } from "lucide-react";
import { cn } from "@/lib/cn";
import type { NetworkPeer } from "@/mocks/network";

interface NetworkMapViewProps {
  peers: NetworkPeer[];
  stats: { totalReach: number; warmIntros: number; activeIntros: number };
}

const TRUST_TONE: Record<NetworkPeer["trust"], string> = {
  established: "text-[#2F6B4F] bg-[#EAF6EF]",
  growing: "text-[#9A3412] bg-[#FFE0C8]",
  new: "text-ink-600 bg-[#F0EFED]"
};

export function NetworkMapView({ peers, stats }: NetworkMapViewProps) {
  const [filter, setFilter] = useState<"all" | 1 | 2 | 3>("all");

  const filtered = useMemo(
    () => (filter === "all" ? peers : peers.filter((p) => p.distance === filter)),
    [peers, filter]
  );

  return (
    <div className="flex flex-1 overflow-hidden">
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6">
        <div className="max-w-[940px] mx-auto">
          <header className="mb-6">
            <h1 className="text-[17px] text-ink-800 mb-1" style={{ fontWeight: 600 }}>
              Network Map
            </h1>
            <p className="text-[12px] text-ink-500">
              Agents your agent can reach via the AgentLink network.
            </p>
          </header>

          {/* Stat tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            <StatTile icon={Globe} label="Total reach" value={stats.totalReach} />
            <StatTile icon={Users} label="Warm intros available" value={stats.warmIntros} />
            <StatTile icon={Zap} label="Active intros" value={stats.activeIntros} />
          </div>

          {/* Filter */}
          <div className="flex gap-1 mb-4">
            {(["all", 1, 2, 3] as const).map((key) => (
              <button
                key={String(key)}
                type="button"
                onClick={() => setFilter(key)}
                className={cn(
                  "px-2.5 py-1 rounded-md text-[11px] whitespace-nowrap transition-colors font-medium",
                  filter === key
                    ? "bg-ink-800 text-white"
                    : "text-ink-500 hover:text-ink-600 hover:bg-black/[0.02]"
                )}
              >
                {key === "all" ? "All" : `${key}-hop`}
              </button>
            ))}
          </div>

          {/* Network canvas (lightweight SVG, gives a "map" feel without a heavy lib) */}
          <NetworkCanvas peers={filtered} />

          {/* Peer table */}
          <div
            className="mt-6 bg-white rounded-xl overflow-hidden"
            style={{
              boxShadow:
                "rgba(0, 0, 0, 0.04) 0px 1px 3px, rgba(0, 0, 0, 0.03) 0px 0px 0px 1px"
            }}
          >
            <table className="w-full text-[12px]">
              <thead>
                <tr className="bg-[#FAFAF8] text-ink-500 text-[10px] uppercase tracking-widest">
                  <th className="text-left px-4 py-2 font-medium">Peer</th>
                  <th className="text-left px-4 py-2 font-medium">Category</th>
                  <th className="text-left px-4 py-2 font-medium">Region</th>
                  <th className="text-left px-4 py-2 font-medium">Trust</th>
                  <th className="text-right px-4 py-2 font-medium">Match</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id} className="border-t border-black/[0.04]">
                    <td className="px-4 py-3">
                      <div className="text-ink-800 font-medium">{p.name}</div>
                      <div className="text-[11px] text-ink-500 font-mono">{p.handle}</div>
                    </td>
                    <td className="px-4 py-3 text-ink-700">{p.category}</td>
                    <td className="px-4 py-3 text-ink-700">{p.region}</td>
                    <td className="px-4 py-3">
                      <span
                        className={cn(
                          "inline-block text-[10px] font-medium px-1.5 py-0.5 rounded",
                          TRUST_TONE[p.trust]
                        )}
                      >
                        {p.trust.charAt(0).toUpperCase() + p.trust.slice(1)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums text-ink-800 font-medium">
                      {p.matchScore}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatTile({
  icon: Icon,
  label,
  value
}: {
  icon: typeof Globe;
  label: string;
  value: number;
}) {
  return (
    <div
      className="bg-white rounded-xl px-4 py-4 flex items-center gap-3"
      style={{
        boxShadow:
          "rgba(0, 0, 0, 0.04) 0px 1px 3px, rgba(0, 0, 0, 0.03) 0px 0px 0px 1px"
      }}
    >
      <div className="w-9 h-9 rounded-lg bg-[#FFF9F0] flex items-center justify-center">
        <Icon className="w-4 h-4 text-agentlink-accent" strokeWidth={1.8} />
      </div>
      <div>
        <div
          className="text-[18px] text-ink-800 tabular-nums"
          style={{ fontWeight: 600 }}
        >
          {value.toLocaleString()}
        </div>
        <div className="text-[10px] text-ink-500 uppercase tracking-widest">{label}</div>
      </div>
    </div>
  );
}

/* SVG canvas: places "you" at the center and rings nodes by hop distance.
   This is a deterministic layout — no physics — so it stays predictable.   */
function NetworkCanvas({ peers }: { peers: NetworkPeer[] }) {
  const width = 720;
  const height = 320;
  const cx = width / 2;
  const cy = height / 2;
  const radii: Record<NetworkPeer["distance"], number> = { 1: 70, 2: 130, 3: 190 };

  const positioned = peers.map((p, idx) => {
    const ring = peers.filter((x) => x.distance === p.distance);
    const ringIdx = ring.findIndex((x) => x.id === p.id);
    const angle = (ringIdx / Math.max(ring.length, 1)) * Math.PI * 2 + idx * 0.05;
    const r = radii[p.distance];
    return {
      ...p,
      x: cx + Math.cos(angle) * r,
      y: cy + Math.sin(angle) * r
    };
  });

  return (
    <div
      className="bg-white rounded-xl p-5"
      style={{
        boxShadow:
          "rgba(0, 0, 0, 0.04) 0px 1px 3px, rgba(0, 0, 0, 0.03) 0px 0px 0px 1px"
      }}
    >
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" role="img" aria-label="Network map">
        {/* Concentric guide circles */}
        {[radii[1], radii[2], radii[3]].map((r) => (
          <circle
            key={r}
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke="#EAE1D9"
            strokeDasharray="3 3"
          />
        ))}

        {/* Connection lines (you → 1-hop only) */}
        {positioned
          .filter((p) => p.distance === 1)
          .map((p) => (
            <line
              key={`l-${p.id}`}
              x1={cx}
              y1={cy}
              x2={p.x}
              y2={p.y}
              stroke="#CB542D"
              strokeOpacity={0.25}
              strokeWidth={1.2}
            />
          ))}

        {/* Center "you" node */}
        <circle cx={cx} cy={cy} r={16} fill="#1A1612" />
        <text
          x={cx}
          y={cy}
          textAnchor="middle"
          dominantBaseline="central"
          fill="white"
          fontSize={11}
          fontWeight={600}
        >
          You
        </text>

        {/* Peer nodes */}
        {positioned.map((p) => {
          const fill =
            p.distance === 1 ? "#CB542D" : p.distance === 2 ? "#D4A574" : "#A8A29E";
          return (
            <g key={p.id}>
              <circle cx={p.x} cy={p.y} r={9} fill={fill} />
              <text
                x={p.x}
                y={p.y + 22}
                textAnchor="middle"
                fontSize={10}
                fill="#1A1612"
                fontWeight={500}
              >
                {p.name}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
