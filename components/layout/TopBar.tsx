import { Menu } from "lucide-react";

export function TopBar() {
  return (
    <header className="h-[48px] bg-white flex items-center px-4 shrink-0 z-10 border-b border-black/[0.04]">
      <button
        type="button"
        className="md:hidden w-8 h-8 rounded-lg hover:bg-black/[0.03] flex items-center justify-center mr-2 transition-colors"
        aria-label="Open navigation"
      >
        <Menu className="w-4 h-4 text-ink-500" strokeWidth={2} />
      </button>

      <div className="flex items-center gap-2.5">
        <div
          className="shrink-0 rounded-md bg-agentlink-accent flex items-center justify-center text-white"
          style={{ width: 26, height: 26, fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: 14 }}
          aria-hidden
        >
          A
        </div>
        <span
          className="text-[16px] text-ink-800"
          style={{ fontFamily: "Outfit, sans-serif", fontWeight: 700 }}
        >
          AgentLink
        </span>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <span className="text-[11px] text-ink-400 hidden sm:inline font-mono">
          agentlink.ai/@berson
        </span>
        <button
          type="button"
          className="w-8 h-8 rounded-full bg-ink-800 text-white text-[11px] font-medium flex items-center justify-center hover:opacity-90 transition-opacity"
          aria-label="Open user menu"
        >
          AL
        </button>
      </div>
    </header>
  );
}
