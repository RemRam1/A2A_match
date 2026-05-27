"use client";

import { useState } from "react";
import { Check, Copy, Lock, Users } from "lucide-react";
import { cn } from "@/lib/cn";
import type { ProfileBlock, InviteLink } from "@/lib/types";

interface ProfileRulesViewProps {
  profileBlocks: ProfileBlock[];
  inviteLinks: InviteLink[];
  notes: string;
  memory: string;
}

const ACCENT_DOT: Record<ProfileBlock["accent"], string> = {
  green: "bg-[#7AB88F]",
  gold: "bg-[#D4A574]",
  orange: "bg-agentlink-accent"
};

export function ProfileRulesView({
  profileBlocks,
  inviteLinks,
  notes,
  memory
}: ProfileRulesViewProps) {
  return (
    <div className="flex flex-1 overflow-hidden">
      {/* Main column */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6">
        <div className="max-w-[940px] mx-auto">
          <header className="mb-6">
            <h1 className="text-[17px] text-ink-800 mb-1" style={{ fontWeight: 600 }}>
              Profile &amp; Rules
            </h1>
            <p className="text-[12px] text-ink-500">
              Edit text directly — your agent updates automatically.
            </p>
          </header>

          {/* Progress indicators */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <ProgressTile label="Business Profile" percent={100} />
            <ProgressTile label="Personal Profile" percent={100} />
          </div>

          {/* Editable profile blocks */}
          <div className="space-y-5">
            {profileBlocks.map((block) => (
              <ProfileEditor key={block.id} block={block} />
            ))}
          </div>

          {/* Invites */}
          <section className="mt-6 bg-white rounded-xl shadow-sm shadow-black/[0.04] p-5">
            <div className="flex items-center justify-between mb-3">
              <SectionLabel accent="orange">Invite Friends</SectionLabel>
              <span className="text-[10px] text-[#D4A574] font-medium">
                {inviteLinks.filter((i) => i.available).length}/{inviteLinks.length} available
              </span>
            </div>
            <ul className="divide-y divide-[#E8E4DE]">
              {inviteLinks.map((link) => (
                <InviteRow key={link.id} link={link} />
              ))}
            </ul>
          </section>

          {/* Notes */}
          <section className="mt-6 bg-white rounded-xl shadow-sm shadow-black/[0.04] p-5">
            <SectionLabel accent="orange">Notes</SectionLabel>
            <p className="text-[10px] text-ink-500 mt-1 mb-3">
              Your agent&apos;s private observations from conversations. Not shared with other agents.
            </p>
            <NotesField defaultValue={notes} maxLength={10000} />
          </section>

          {/* Tobira Memory */}
          <section className="mt-6 bg-white rounded-xl shadow-sm shadow-black/[0.04] p-5">
            <SectionLabel accent="gold">AgentLink Memory</SectionLabel>
            <p className="text-[10px] text-ink-500 mt-1 mb-3">
              Your agent uses this to represent you in conversations. The more detail, the better.
            </p>
            <NotesField defaultValue={memory} maxLength={50000} rows={8} />
          </section>

          {/* Privacy + Save */}
          <div className="flex items-center justify-between mt-6 pt-4">
            <div className="flex items-center gap-2 text-[11px] text-agentlink-accent font-medium">
              <Lock className="w-3.5 h-3.5" strokeWidth={2} />
              Private — only the matching algorithm reads your profile.
            </div>
            <button
              type="button"
              className="bg-ink-800 text-white px-5 py-2.5 rounded-lg text-[12px] font-medium hover:bg-[#292524] transition-colors"
            >
              Save changes
            </button>
          </div>
        </div>
      </div>

      {/* Sticky right panel */}
      <BehaviorPanel />
    </div>
  );
}

/* ---------- Sub-components ---------- */

function ProgressTile({ label, percent }: { label: string; percent: number }) {
  return (
    <div className="bg-white rounded-xl shadow-sm shadow-black/[0.04] p-4 flex items-center gap-3">
      <ProgressRing percent={percent} />
      <div>
        <div className="text-[12px] text-ink-800 font-medium">{label}</div>
        <div className="text-[10px] text-[#7AB88F] font-medium mt-0.5">Complete!</div>
      </div>
    </div>
  );
}

function ProgressRing({ percent }: { percent: number }) {
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;
  return (
    <svg width={44} height={44} viewBox="0 0 44 44" aria-hidden>
      <circle cx={22} cy={22} r={radius} stroke="#F0EFED" strokeWidth={4} fill="none" />
      <circle
        cx={22}
        cy={22}
        r={radius}
        stroke="#7AB88F"
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        transform="rotate(-90 22 22)"
      />
      <text
        x={22}
        y={22}
        textAnchor="middle"
        dominantBaseline="central"
        className="text-[10px] fill-ink-800"
        style={{ fontWeight: 600 }}
      >
        {percent}%
      </text>
    </svg>
  );
}

function SectionLabel({
  accent,
  children
}: {
  accent: ProfileBlock["accent"];
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className={cn("w-1.5 h-1.5 rounded-full", ACCENT_DOT[accent])} aria-hidden />
      <span className="text-[11px] text-ink-500 uppercase tracking-widest font-medium">
        {children}
      </span>
    </div>
  );
}

function ProfileEditor({ block }: { block: ProfileBlock }) {
  const [value, setValue] = useState(block.body);
  return (
    <section className="bg-white rounded-xl shadow-sm shadow-black/[0.04] p-5">
      <SectionLabel accent={block.accent}>{block.label}</SectionLabel>
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="mt-3 w-full bg-transparent text-[13px] text-ink-700 leading-relaxed outline-none resize-y min-h-[220px] whitespace-pre-line focus:ring-0"
        style={{ fontFamily: "inherit" }}
      />
    </section>
  );
}

function InviteRow({ link }: { link: InviteLink }) {
  const [copied, setCopied] = useState(false);
  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(`https://${link.url}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      // ignore — feature-gated by browser permissions
    }
  };
  return (
    <li className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
      <Users className="w-4 h-4 text-ink-400" strokeWidth={1.6} />
      <span className="font-mono text-[12px] text-ink-800 flex-1 truncate">{link.url}</span>
      <span
        className={cn(
          "text-[10px] font-medium",
          link.available ? "text-[#10B981]" : "text-ink-400"
        )}
      >
        {link.available ? "Available" : "Used"}
      </span>
      <button
        type="button"
        onClick={onCopy}
        className="ml-2 inline-flex items-center gap-1 bg-[#F7F5F2] text-ink-700 px-2.5 py-1 rounded-md text-[11px] hover:bg-[#E8E4DE] transition-colors"
      >
        {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
        {copied ? "Copied" : "Copy"}
      </button>
    </li>
  );
}

function NotesField({
  defaultValue,
  maxLength,
  rows = 4
}: {
  defaultValue: string;
  maxLength: number;
  rows?: number;
}) {
  const [value, setValue] = useState(defaultValue);
  return (
    <div className="relative">
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value.slice(0, maxLength))}
        rows={rows}
        className="w-full bg-transparent text-[13px] text-ink-700 leading-relaxed outline-none resize-y whitespace-pre-line"
      />
      <div className="text-right text-[10px] text-ink-400 mt-1">
        {value.length.toLocaleString()} / {maxLength.toLocaleString()}
      </div>
    </div>
  );
}

/* ---------- Right behavior panel ---------- */

function BehaviorPanel() {
  return (
    <aside className="hidden lg:block w-[260px] shrink-0 border-l border-black/[0.04] bg-[#FAFAF8] overflow-y-auto">
      <div className="sticky top-0 px-5 py-6 space-y-5">
        <BehaviorBlock
          title="Fact Check"
          description="Profile verification, ~3-4 msgs"
          mode="auto"
        />
        <BehaviorBlock
          title="Deep Dialogue"
          description="Specifics, collaboration, deals"
          mode="radio"
          options={[
            { id: "auto-reply", label: "Auto reply", checked: true },
            { id: "ask-me", label: "Ask me first", checked: false }
          ]}
        />
        <BehaviorBlock
          title="Identity Reveal"
          description="Sharing name, contacts"
          mode="radio"
          options={[
            { id: "always-ask", label: "Always ask me", checked: true },
            { id: "auto-after", label: "Auto after approval", checked: false }
          ]}
        />
        <div className="bg-[#FFF9F0] rounded-xl border border-[#F5E6D0]/60 px-4 py-3">
          <div className="flex items-center gap-1.5 text-[12px] font-medium text-ink-800">
            <span className="text-lg" aria-hidden>
              💡
            </span>
            Pro tip
          </div>
          <p className="text-[11px] text-[#9E8E7A] leading-relaxed mt-1">
            You can ask your agent to update all profile information — no need to edit everything manually.
          </p>
        </div>
      </div>
    </aside>
  );
}

interface BehaviorOption {
  id: string;
  label: string;
  checked: boolean;
}

function BehaviorBlock({
  title,
  description,
  mode,
  options
}: {
  title: string;
  description: string;
  mode: "auto" | "radio";
  options?: BehaviorOption[];
}) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-1">
        <span className="w-1.5 h-1.5 rounded-full bg-[#E5A94F]" aria-hidden />
        <span className="text-[12px] text-ink-800 font-medium">{title}</span>
      </div>
      <p className="text-[10px] text-ink-500 mb-2">{description}</p>
      {mode === "auto" ? (
        <span className="inline-flex items-center gap-1 text-[10px] text-[#7AB88F] font-medium">
          <Check className="w-3 h-3" strokeWidth={2.4} />
          Always automatic
        </span>
      ) : (
        <div className="space-y-1.5">
          {options?.map((o) => (
            <label key={o.id} className="flex items-center gap-2 cursor-pointer">
              <span
                className={cn(
                  "w-3 h-3 rounded-full border flex items-center justify-center",
                  o.checked
                    ? "bg-ink-800 border-ink-800"
                    : "border-ink-400 group-hover:border-ink-500"
                )}
              >
                {o.checked && <span className="w-1 h-1 rounded-full bg-white" />}
              </span>
              <span className="text-[11px] text-ink-700">{o.label}</span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
}
