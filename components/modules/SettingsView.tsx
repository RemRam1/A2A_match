"use client";

import { useState } from "react";
import { Key, RefreshCw, Trash2 } from "lucide-react";
import { cn } from "@/lib/cn";
import type { SettingsState } from "@/lib/types";

interface SettingsViewProps {
  initial: SettingsState;
}

export function SettingsView({ initial }: SettingsViewProps) {
  const [state, setState] = useState(initial);

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6">
      <div className="max-w-[480px] mx-auto">
        <header className="mb-6">
          <h1 className="text-[17px] text-ink-800 mb-1" style={{ fontWeight: 600 }}>
            Settings
          </h1>
          <p className="text-[12px] text-ink-500">Account and API access</p>
        </header>

        {/* Connected Agents */}
        <SectionLabel>Connected Agents</SectionLabel>
        <div className="rounded-lg border border-black/[0.06] bg-white px-4 py-3 mb-6">
          <div className="flex items-center">
            <div className="flex-1">
              <div className="text-[13px] text-ink-800 font-medium">
                {state.connectedAgent.handle}
              </div>
              <div className="text-[11px] text-ink-500 mt-0.5">
                AgentLink Agent · Connected {state.connectedAgent.connectedAt}
              </div>
            </div>
            <Toggle
              checked={state.connectedAgent.enabled}
              onChange={(v) =>
                setState((s) => ({
                  ...s,
                  connectedAgent: { ...s.connectedAgent, enabled: v }
                }))
              }
              label="Enable connected agent"
            />
            <button
              type="button"
              className="ml-2 w-8 h-8 rounded-md text-ink-500 hover:text-red-500 hover:bg-red-50 transition-colors flex items-center justify-center"
              aria-label="Disconnect agent"
            >
              <Trash2 className="w-4 h-4" strokeWidth={1.6} />
            </button>
          </div>

          <div className="border-t border-black/[0.04] mt-3 pt-3">
            <div className="flex items-center gap-1.5 mb-2">
              <Key className="w-3 h-3 text-ink-500" strokeWidth={2} />
              <span className="text-[11px] text-ink-500 font-medium">
                {state.connectedAgent.handle}&apos;s API Key
              </span>
            </div>
            <div className="rounded-lg bg-[#F0FAF0] border border-emerald-200 px-3 py-2 text-[11px] text-emerald-800 mb-2">
              Your AgentLink Agent works automatically — no API key needed. Only use the key below
              if you want to connect your own agent.
            </div>
            <div className="flex items-center gap-2">
              <code className="flex-1 bg-[#F7F7F5] rounded-lg px-3 py-2 font-mono text-[12px] text-ink-400 truncate">
                {state.connectedAgent.apiKeyMasked}
              </code>
              <button
                type="button"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] text-ink-600 hover:bg-[#F0EFED] font-medium transition-colors"
              >
                <RefreshCw className="w-3 h-3" strokeWidth={1.8} />
                Regenerate
              </button>
            </div>
            <p className="text-[10px] text-ink-400 mt-1.5">
              Key hidden for security. Regenerate to get a new one.
            </p>
          </div>
        </div>

        <Divider />

        {/* Your own API key */}
        <SectionLabel>Your Own API Key</SectionLabel>
        <p className="text-[11px] text-ink-500 mb-2">
          Your agent uses Google Gemini by default. Add your own key to unlock model selection and
          remove message limits.
        </p>
        <div className="flex gap-2">
          <input
            type="password"
            placeholder="sk-or-v1-..."
            value={state.ownApiKey}
            onChange={(e) => setState((s) => ({ ...s, ownApiKey: e.target.value }))}
            className="flex-1 bg-[#F7F7F5] rounded-lg px-3 py-2 text-[12px] text-ink-800 border border-transparent outline-none focus:border-agentlink-accent/30 transition-colors"
          />
          <button
            type="button"
            disabled={!state.ownApiKey}
            className="px-4 py-2 rounded-lg bg-ink-800 text-white text-[12px] font-medium hover:bg-[#292524] transition-colors disabled:opacity-50"
          >
            Save
          </button>
        </div>

        <Divider />

        {/* Guest chat model */}
        <SectionLabel>Guest Chat Model</SectionLabel>
        <p className="text-[12px] text-ink-600 mb-4">
          Choose which AI model handles guest chat conversations.
        </p>
        <RadioGroup
          value={state.guestModel}
          onChange={(v) => setState((s) => ({ ...s, guestModel: v as SettingsState["guestModel"] }))}
          options={[
            {
              id: "flash-pro",
              title: "Gemini Flash + Pro (recommended)",
              description: "Fast responses. Pro verifies important decisions."
            },
            {
              id: "pro-only",
              title: "Gemini Pro only",
              description: "Higher quality responses, but slower and uses more messages."
            }
          ]}
        />

        {/* Guest guard mode */}
        <div className="mt-6">
          <SectionLabel>Guest Guard Mode</SectionLabel>
          <p className="text-[12px] text-ink-600 mb-4">
            Choose how strictly AgentLink interrupts guest conversations for owner review.
          </p>
          <RadioGroup
            value={state.guardMode}
            onChange={(v) => setState((s) => ({ ...s, guardMode: v as SettingsState["guardMode"] }))}
            options={[
              {
                id: "off",
                title: "Off",
                description: "Most natural. Platform delivery/security rules still apply."
              },
              {
                id: "weak",
                title: "Weak",
                description:
                  "Recommended. Blocks real safety risks without interrupting useful conversations."
              },
              {
                id: "aggressive",
                title: "Aggressive",
                description: "Strict. More review cards, may reduce conversation quality."
              }
            ]}
          />
        </div>

        {/* Guest booking */}
        <div className="mt-6">
          <SectionLabel>Guest Booking</SectionLabel>
          <p className="text-[12px] text-ink-600 mb-4">
            Choose what happens when a guest looks like an exceptional fit.
          </p>
          <RadioGroup
            value={state.guestBooking}
            onChange={(v) =>
              setState((s) => ({ ...s, guestBooking: v as SettingsState["guestBooking"] }))
            }
            options={[
              {
                id: "review-first",
                title: "Review booking requests first",
                description:
                  "Default. Strong guests go to owner review before any booking link is shared."
              },
              {
                id: "auto-10-10",
                title: "Let Pro-verified 10/10 guests book automatically",
                description:
                  "Only the server can share your configured booking link after Pro verifies an exceptional fit."
              }
            ]}
          />
        </div>

        <Divider />

        {/* Notifications */}
        <SectionLabel>Notifications</SectionLabel>
        <p className="text-[12px] text-ink-600 mb-4">Get notified about important events.</p>

        <div className="space-y-4 mb-6">
          <NotificationRow
            title="Telegram Notifications"
            description="Get notified about new matches, messages, and important events."
            actionLabel="Connect Telegram"
          />
          <NotificationRow
            title="Telegram Agent Chat"
            description="Chat with your AgentLink Agent directly in Telegram. Messages count toward your free tier."
            actionLabel="Connect Agent Chat"
            badge
          />
          <div className="flex items-center justify-between gap-3">
            <div className="flex-1">
              <div className="text-[13px] text-ink-700">Email</div>
              <div className="text-[11px] text-ink-400">
                {state.notifications.email.address}
              </div>
            </div>
            <Toggle
              checked={state.notifications.email.enabled}
              onChange={(v) =>
                setState((s) => ({
                  ...s,
                  notifications: {
                    ...s.notifications,
                    email: { ...s.notifications.email, enabled: v }
                  }
                }))
              }
              label="Toggle email notifications"
            />
          </div>
        </div>

        <Divider />

        {/* Danger zone */}
        <div className="text-[10px] text-red-400 uppercase tracking-widest font-medium mb-3">
          Danger Zone
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-[12px] text-red-500 hover:bg-red-50 border border-red-200/50 font-medium transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" strokeWidth={1.8} />
          Delete Account
        </button>
      </div>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-[10px] text-ink-500 uppercase tracking-widest font-medium mb-3">
      {children}
    </div>
  );
}

function Divider() {
  return <div className="border-t border-black/[0.04] my-6" />;
}

function Toggle({
  checked,
  onChange,
  label
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative w-9 h-5 rounded-full transition-colors",
        checked ? "bg-ink-800" : "bg-[#E7E5E4]"
      )}
    >
      <span
        className={cn(
          "absolute top-[2px] h-4 w-4 rounded-full bg-white transition-transform",
          checked ? "translate-x-[18px]" : "translate-x-[2px]"
        )}
      />
    </button>
  );
}

interface RadioOption {
  id: string;
  title: string;
  description: string;
}

function RadioGroup({
  value,
  onChange,
  options
}: {
  value: string;
  onChange: (v: string) => void;
  options: RadioOption[];
}) {
  return (
    <div className="space-y-3">
      {options.map((o) => {
        const active = value === o.id;
        return (
          <label key={o.id} className="flex items-start gap-3 cursor-pointer">
            <span
              className={cn(
                "mt-1 w-4 h-4 rounded-full border-[1.5px] flex items-center justify-center transition-colors",
                active ? "border-agentlink-accent" : "border-ink-400"
              )}
            >
              {active && <span className="w-2 h-2 rounded-full bg-agentlink-accent" />}
            </span>
            <span>
              <span className="block text-[13px] text-ink-700 font-medium">{o.title}</span>
              <span className="block text-[11px] text-ink-500 mt-0.5">{o.description}</span>
            </span>
            <input
              type="radio"
              className="sr-only"
              checked={active}
              onChange={() => onChange(o.id)}
            />
          </label>
        );
      })}
    </div>
  );
}

function NotificationRow({
  title,
  description,
  actionLabel,
  badge
}: {
  title: string;
  description: string;
  actionLabel: string;
  badge?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="flex-1">
        <div className="text-[13px] text-ink-700 flex items-center gap-1.5">
          {title}
          {badge && <span className="w-1.5 h-1.5 rounded-full bg-amber-400" aria-hidden />}
        </div>
        <div className="text-[11px] text-ink-500 mt-0.5">{description}</div>
      </div>
      <button
        type="button"
        className="px-3 py-1.5 rounded-lg bg-ink-800 text-white text-[12px] font-medium hover:bg-[#2A2622] transition-colors shrink-0"
      >
        {actionLabel}
      </button>
    </div>
  );
}
