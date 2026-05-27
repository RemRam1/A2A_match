"use client";

import { useMemo, useState } from "react";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";
import { MOCK_CONVERSATIONS } from "@/mocks/conversations";
import type { Conversation, ConversationStatus } from "@/lib/types";

type FilterKey = "all" | ConversationStatus;

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "in-progress", label: "In Progress" },
  { key: "pending", label: "Pending" },
  { key: "approved", label: "Approved" },
  { key: "closed", label: "Closed" },
  { key: "archived", label: "Archived" }
];

export function InboxView({ initialConversations }: { initialConversations: Conversation[] }) {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const conversations = initialConversations.length ? initialConversations : MOCK_CONVERSATIONS;

  const filtered = useMemo(
    () => (filter === "all" ? conversations : conversations.filter((c) => c.status === filter)),
    [conversations, filter]
  );

  const selected = filtered.find((c) => c.id === selectedId) ?? null;

  return (
    <div className="flex flex-1 overflow-hidden">
      {/* Conversation list */}
      <div
        className="flex w-full md:w-[260px] md:min-w-[260px] bg-white shrink-0 flex-col overflow-hidden"
        style={{ borderRight: "1px solid rgba(0, 0, 0, 0.04)" }}
      >
        <div className="px-4 pt-4 pb-3">
          <div className="text-[12px] text-ink-500 uppercase tracking-wider mb-3 font-medium">
            Conversations
          </div>
          <div className="flex gap-1 flex-wrap">
            {FILTERS.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  className={cn(
                    "px-2.5 py-1 rounded-md text-[11px] whitespace-nowrap transition-colors font-medium",
                    active
                      ? "bg-ink-800 text-white"
                      : "text-ink-500 hover:text-ink-600 hover:bg-black/[0.02]"
                  )}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="px-4 py-2 border-t border-black/[0.03]">
          <div className="text-[10px] text-ink-400 uppercase tracking-wider font-medium">
            This Week · {filtered.length} Conversation{filtered.length === 1 ? "" : "s"}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-2">
          {filtered.map((conv) => {
            const isActive = selected?.id === conv.id;
            return (
              <button
                key={conv.id}
                type="button"
                onClick={() => setSelectedId(conv.id)}
                className={cn(
                  "flex items-center gap-3 w-full px-3 py-3 text-left rounded-lg transition-all my-0.5",
                  isActive ? "bg-black/[0.03]" : "hover:bg-black/[0.02]"
                )}
              >
                <div className="shrink-0 mt-0.5">
                  <div
                    className="rounded-md bg-agentlink-accent text-white flex items-center justify-center"
                    style={{ width: 28, height: 28, fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: 12 }}
                    aria-hidden
                  >
                    {conv.avatar}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] text-[#D4A574] font-medium">{conv.title}</span>
                    <span className="text-[10px] text-ink-400">{conv.updatedLabel}</span>
                  </div>
                  <div className="flex items-center justify-between mt-0.5">
                    <span className="text-[11px] text-ink-500 truncate pr-2">{conv.preview}</span>
                    {conv.badge && (
                      <span className="text-[10px] text-[#D4A574] shrink-0 font-medium">{conv.badge}</span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}

          {/* Empty / waiting hint, matching the legacy "agent is looking for matches" panel */}
          <div className="flex flex-col items-center text-center py-6 mt-2">
            <Sparkles className="w-5 h-5 text-[#E5D5C0] mb-2" strokeWidth={1.2} />
            <div className="text-[12px] text-ink-400 font-medium">
              Your agent is looking for potential matches…
            </div>
            <div className="text-[10px] text-[#D6D3D1] mt-0.5">
              First results usually within 24 hours
            </div>
          </div>
        </div>
      </div>

      {/* Detail pane */}
      <div className="hidden md:flex flex-1 flex-col bg-[#F9F8F6] overflow-hidden">
        {selected ? (
          <ConversationDetail conversation={selected} />
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <Sparkles className="w-6 h-6 text-[#E5D5C0] mx-auto mb-2" strokeWidth={1.2} />
              <p className="text-[13px] text-ink-400 font-medium">Select a conversation</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ConversationDetail({ conversation }: { conversation: Conversation }) {
  return (
    <div className="flex-1 overflow-y-auto p-8">
      <header className="mb-6">
        <h2 className="text-[18px] text-ink-800 font-semibold">{conversation.title}</h2>
        <p className="text-[12px] text-ink-500 mt-1">Updated {conversation.updatedLabel} ago</p>
      </header>
      <article className="bg-white rounded-2xl border border-black/[0.04] p-6 shadow-sm shadow-black/[0.03] text-[13px] leading-relaxed text-ink-700 whitespace-pre-line">
        {conversation.preview}
      </article>
    </div>
  );
}
