"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ChartColumn,
  Globe,
  Inbox,
  MessageCircle,
  MessageSquare,
  Settings,
  User
} from "lucide-react";
import { cn } from "@/lib/cn";

type NavItem = {
  href: string;
  label: string;
  icon: typeof Inbox;
  hasIndicator?: boolean;
};

const NAV_ITEMS: NavItem[] = [
  { href: "/agent-chat", label: "Agent Chat", icon: MessageCircle, hasIndicator: true },
  { href: "/inbox", label: "Inbox", icon: Inbox },
  { href: "/profile-rules", label: "Profile & Rules", icon: User },
  { href: "/guest-chat", label: "Guest Chat", icon: MessageSquare },
  { href: "/metrics", label: "Metrics", icon: ChartColumn },
  { href: "/network-map", label: "Network Map", icon: Globe },
  { href: "/settings", label: "Settings", icon: Settings }
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex w-[220px] shrink-0 flex-col">
      <div className="flex flex-col h-full px-3 pt-4 pb-3">
        {/* Account switcher */}
        <div className="relative mb-5">
          <button
            type="button"
            className="w-full flex items-center gap-3 px-2 py-1.5 rounded-xl hover:bg-white/50 transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-ink-800 flex items-center justify-center shrink-0">
              <span className="text-white text-[11px] font-medium">A</span>
            </div>
            <div className="flex-1 text-left min-w-0">
              <div className="text-[13px] text-ink-800 truncate flex items-center gap-1.5 font-medium">
                Agent
              </div>
              <div className="text-[11px] text-ink-500">@agent</div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-ink-500" strokeWidth={2} />
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex-1 space-y-0.5">
          {NAV_ITEMS.map((item) => {
            const active = pathname?.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 w-full px-2.5 py-[7px] rounded-lg text-[13px] transition-all duration-100",
                  active
                    ? "bg-white/70 text-ink-800 shadow-sm shadow-black/[0.03] font-medium"
                    : "text-ink-600 hover:bg-white/40 hover:text-ink-700"
                )}
              >
                <span className="relative inline-flex">
                  <Icon className="w-4 h-4" strokeWidth={1.6} />
                  {item.hasIndicator && (
                    <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-[#F8F5F0]" />
                  )}
                </span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Help footer */}
        <div className="mt-auto pt-4">
          <button
            type="button"
            className="flex items-center gap-2.5 px-2.5 py-2.5 rounded-xl text-[12px] text-ink-500 hover:text-ink-600 hover:bg-white/40 w-full transition-colors"
          >
            <div
              className="shrink-0 rounded bg-agentlink-accent text-white flex items-center justify-center"
              style={{ width: 20, height: 20, fontSize: 11, fontFamily: "Outfit, sans-serif", fontWeight: 700 }}
              aria-hidden
            >
              A
            </div>
            <span>Need help?</span>
            <span className="text-agentlink-accent font-medium">Primer</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
