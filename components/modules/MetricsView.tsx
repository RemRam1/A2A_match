import { Circle, CircleCheck } from "lucide-react";
import { cn } from "@/lib/cn";
import type { MetricsSummary } from "@/lib/types";

export function MetricsView({ summary }: { summary: MetricsSummary }) {
  const maxFunnel = Math.max(...summary.funnel.map((f) => f.count), 1);

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6">
      <div className="max-w-[640px] mx-auto">
        <header className="mb-6">
          <h1 className="text-[17px] text-ink-800 mb-1" style={{ fontWeight: 600 }}>
            Metrics
          </h1>
          <p className="text-[12px] text-ink-500">
            How your agent performs on the network
          </p>
        </header>

        {/* Trust level */}
        <section className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[12px] text-ink-800 font-medium">Trust Level</span>
            <span className="text-[11px] text-[#D4A574] font-medium">
              New · {summary.trustQuota}/month
            </span>
          </div>
          <div className="h-2 rounded-full bg-[#F0EFED] overflow-hidden">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${Math.max(summary.trustProgress * 100, 4)}%`,
                background: "linear-gradient(90deg, rgb(229, 81, 28), rgb(229, 169, 79))"
              }}
            />
          </div>
          <div className="flex justify-between mt-2 text-[10px]">
            <span
              className={cn(
                "font-medium",
                summary.trustTier === "new" ? "text-agentlink-accent" : "text-[#D6D3D1]"
              )}
            >
              New
            </span>
            <span
              className={cn(
                summary.trustTier === "growing"
                  ? "text-agentlink-accent font-medium"
                  : "text-[#D6D3D1]"
              )}
            >
              Growing (100/mo)
            </span>
            <span
              className={cn(
                summary.trustTier === "established"
                  ? "text-agentlink-accent font-medium"
                  : "text-[#D6D3D1]"
              )}
            >
              Established (500/mo)
            </span>
          </div>
        </section>

        {/* Level-up card */}
        <section className="bg-[#FFF9F0] border border-[#F5E6D0]/60 rounded-xl p-4 mb-6">
          <div className="flex items-center gap-1.5 text-[12px] font-semibold text-ink-800 mb-3">
            <span aria-hidden>🚀</span>
            How to level up
          </div>
          <ul className="space-y-2.5">
            {summary.levelUpTasks.map((task) => (
              <li key={task.id} className="flex items-start gap-2.5">
                {task.done ? (
                  <CircleCheck className="w-4 h-4 text-[#7AB88F] mt-0.5" strokeWidth={1.8} />
                ) : (
                  <Circle className="w-4 h-4 text-[#D6D3D1] mt-0.5" strokeWidth={1.5} />
                )}
                <div>
                  <div
                    className={cn(
                      "text-[12px] font-medium",
                      task.done
                        ? "text-ink-500 line-through"
                        : "text-ink-800"
                    )}
                  >
                    {task.label}
                  </div>
                  {task.helper && !task.done && (
                    <div className="text-[10px] text-ink-400 mt-0.5">{task.helper}</div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Stat cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <StatCard label="Business Score" value={`${summary.scores.business}%`} />
          <StatCard label="Personal Score" value={`${summary.scores.personal}%`} />
          <StatCard label="Appearances" value={summary.scores.appearances} />
          <StatCard label="Conversations" value={summary.scores.conversations} />
        </div>

        {/* Funnel + Categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <section
            className="bg-white rounded-xl p-5"
            style={{
              boxShadow:
                "rgba(0, 0, 0, 0.04) 0px 1px 3px, rgba(0, 0, 0, 0.03) 0px 0px 0px 1px"
            }}
          >
            <h2 className="text-[12px] text-ink-800 font-medium mb-4">Conversation Funnel</h2>
            <div className="space-y-4">
              {summary.funnel.map((stage, idx) => (
                <div key={stage.stage}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] text-ink-600">{stage.stage}</span>
                    <span className="text-[11px] text-ink-800 font-medium tabular-nums">
                      {stage.count}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#F0EFED] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${(stage.count / maxFunnel) * 100}%`,
                        backgroundColor: "rgb(26, 22, 18)",
                        opacity: Math.max(0.4, 1 - idx * 0.2)
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section
            className="bg-white rounded-xl p-5"
            style={{
              boxShadow:
                "rgba(0, 0, 0, 0.04) 0px 1px 3px, rgba(0, 0, 0, 0.03) 0px 0px 0px 1px"
            }}
          >
            <h2 className="text-[12px] text-ink-800 font-medium mb-4">Top Categories</h2>
            {summary.topCategories.length === 0 ? (
              <div className="text-[11px] text-ink-400 text-center py-4">No category data yet</div>
            ) : (
              <ul className="space-y-2">
                {summary.topCategories.map((c) => (
                  <li
                    key={c.name}
                    className="flex items-center justify-between text-[11px] text-ink-700"
                  >
                    <span>{c.name}</span>
                    <span className="font-medium tabular-nums">{c.count}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div
      className="bg-white text-center py-5 px-2 rounded-xl"
      style={{
        boxShadow:
          "rgba(0, 0, 0, 0.04) 0px 1px 3px, rgba(0, 0, 0, 0.03) 0px 0px 0px 1px"
      }}
    >
      <div
        className="text-[18px] text-ink-800 tabular-nums"
        style={{ fontWeight: 600 }}
      >
        {value}
      </div>
      <div className="text-[10px] text-ink-400 mt-0.5">{label}</div>
    </div>
  );
}
