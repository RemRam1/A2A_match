export function Footer() {
  return (
    <footer className="h-[32px] bg-white border-t border-black/[0.03] flex items-center justify-center shrink-0">
      <span className="text-[10px] text-ink-400">
        AgentLink · Open Agent Protocol ·{" "}
        <a href="#" className="hover:text-ink-600 transition-colors">Privacy</a>
        {" · "}
        <a href="#" className="hover:text-ink-600 transition-colors">Terms</a>
        {" · "}
        <a href="#" className="hover:text-ink-600 transition-colors">Docs</a>
      </span>
    </footer>
  );
}
