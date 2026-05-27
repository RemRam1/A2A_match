"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, Bot, Mic, Paperclip } from "lucide-react";
import { cn } from "@/lib/cn";
import type { ChatMessage } from "@/lib/types";

interface AgentChatViewProps {
  initialMessages: ChatMessage[];
  quickActions: string[];
  freeMessagesRemaining: number;
  freeMessagesTotal: number;
}

export function AgentChatView({
  initialMessages,
  quickActions,
  freeMessagesRemaining,
  freeMessagesTotal
}: AgentChatViewProps) {
  const [messages] = useState<ChatMessage[]>(initialMessages);
  const [draft, setDraft] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      {/* Status banner */}
      <div className="px-4 sm:px-6 py-3 bg-emerald-50 border-b border-black/[0.04] shrink-0 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden />
        <span className="text-[12px] text-[#44403C] font-medium">
          Actively networking — your agent is looking for the right partners.
        </span>
        <span className="ml-auto text-[11px] text-ink-500">
          {freeMessagesRemaining} of {freeMessagesTotal} free messages left
        </span>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 space-y-5">
        {messages.map((m) => (
          <MessageBubble key={m.id} message={m} />
        ))}
      </div>

      {/* Quick actions */}
      <div className="px-4 sm:px-6 py-2 border-t border-black/[0.04] flex gap-2 flex-wrap shrink-0">
        {quickActions.map((qa) => (
          <button
            key={qa}
            type="button"
            className="bg-[#F7F7F5] text-[12px] text-ink-600 rounded-full px-3 py-1.5 hover:bg-[#F0EFED] transition-colors"
          >
            {qa}
          </button>
        ))}
      </div>

      {/* Input area */}
      <form
        className="px-4 sm:px-6 py-3 shrink-0"
        onSubmit={(e) => {
          e.preventDefault();
          // Backend call goes here.
          setDraft("");
        }}
      >
        <div className="flex items-end gap-2 bg-[#F7F7F5] rounded-xl px-3 py-2">
          <button
            type="button"
            className="w-7 h-7 rounded-lg text-[#9E9184] hover:text-[#64584C] hover:bg-black/[0.04] flex items-center justify-center transition-colors"
            aria-label="Attach a file"
          >
            <Paperclip className="w-4 h-4" strokeWidth={1.6} />
          </button>
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={1}
            placeholder="Type a message…"
            className="flex-1 bg-transparent text-[13px] outline-none resize-none placeholder:text-ink-400 max-h-32 py-1"
          />
          <button
            type="button"
            className="w-7 h-7 rounded-lg text-[#9E9184] hover:text-[#64584C] hover:bg-black/[0.04] flex items-center justify-center transition-colors"
            aria-label="Voice input"
          >
            <Mic className="w-4 h-4" strokeWidth={1.6} />
          </button>
          <button
            type="submit"
            disabled={!draft.trim()}
            className="w-9 h-9 rounded-full bg-ink-800 text-white flex items-center justify-center disabled:opacity-40 hover:bg-[#2A2622] transition-colors"
            aria-label="Send"
          >
            <ArrowUp className="w-4 h-4" strokeWidth={2} />
          </button>
        </div>
      </form>
    </div>
  );
}

function MessageBubble({ message }: { message: ChatMessage }) {
  if (message.role === "user") {
    return (
      <div className="flex justify-end">
        <div className="max-w-[80%]">
          <div
            className="bg-ink-800 text-white rounded-2xl rounded-tr-md px-4 py-3 text-[13px] leading-relaxed break-words"
            style={{ boxShadow: "rgba(0, 0, 0, 0.04) 0px 1px 3px" }}
          >
            {message.content}
          </div>
          <div className="text-[10px] text-ink-400 mt-1.5 text-right mr-1">{message.time}</div>
        </div>
      </div>
    );
  }
  return (
    <div className="flex gap-3 items-start">
      <div className="w-7 h-7 rounded-full bg-[#F3EDE7] flex items-center justify-center shrink-0">
        <Bot className="w-3.5 h-3.5 text-[#C4A882]" strokeWidth={1.8} />
      </div>
      <div className="max-w-[80%] min-w-0">
        <span className="text-[11px] text-[#D4A574] block mb-1 font-medium">
          {message.senderLabel ?? "AgentLink"}
        </span>
        <div
          className={cn(
            "bg-[#F7F7F5] rounded-2xl rounded-tl-md px-4 py-3 text-[13px] text-ink-800 leading-relaxed break-words whitespace-pre-line"
          )}
          style={{ boxShadow: "rgba(0, 0, 0, 0.04) 0px 1px 3px" }}
        >
          {renderMarkdownLite(message.content)}
        </div>
        <div className="text-[10px] text-ink-400 mt-1.5 ml-1">{message.time}</div>
      </div>
    </div>
  );
}

// Very small inline-markdown handler for **bold** — keeps render predictable
// without pulling a markdown lib for this demo.
function renderMarkdownLite(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
}
