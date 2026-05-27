"use client";

import { useMemo, useState } from "react";
import { ArrowUp, Copy, ExternalLink, Globe, Linkedin, Twitter } from "lucide-react";
import { cn } from "@/lib/cn";
import type { GuestCardConfig } from "@/mocks/guestChat";

interface GuestChatViewProps {
  initial: GuestCardConfig;
}

export function GuestChatView({ initial }: GuestChatViewProps) {
  const [config, setConfig] = useState<GuestCardConfig>(initial);
  const [copied, setCopied] = useState(false);

  const update = <K extends keyof GuestCardConfig>(key: K, value: GuestCardConfig[K]) =>
    setConfig((c) => ({ ...c, [key]: value }));

  const updateProfile = (patch: Partial<GuestCardConfig["profile"]>) =>
    setConfig((c) => ({ ...c, profile: { ...c.profile, ...patch } }));

  const updateSocial = (patch: Partial<GuestCardConfig["social"]>) =>
    setConfig((c) => ({ ...c, social: { ...c.social, ...patch } }));

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`https://${config.link}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard blocked */
    }
  };

  const removeTag = (tag: string) =>
    update("tags", config.tags.filter((t) => t !== tag));

  const setWelcome = (idx: number, value: string) =>
    update(
      "welcomeMessages",
      config.welcomeMessages.map((m, i) => (i === idx ? value : m))
    );

  const removeWelcome = (idx: number) =>
    update("welcomeMessages", config.welcomeMessages.filter((_, i) => i !== idx));

  const addWelcome = () =>
    update("welcomeMessages", [...config.welcomeMessages, ""]);

  const bioLen = config.profile.bio.length;

  return (
    <div className="flex flex-1 overflow-hidden">
      {/* ── Left: configuration form ─────────────────────────── */}
      <div className="w-full md:w-[360px] shrink-0 overflow-y-auto px-4 sm:px-6 py-6 md:border-r border-black/[0.04]">
        <div className="space-y-5">
          <div>
            <h2 className="text-[17px] text-ink-800 mb-0.5" style={{ fontWeight: 600 }}>
              Guest Chat
            </h2>
            <p className="text-[12px] text-ink-500">Configure your public chat page</p>
          </div>

          {/* Public toggle card */}
          <div className="bg-[#FFF9F0] rounded-xl p-4 border border-[#F5E6D0]/60">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-[13px] text-ink-800 flex items-center gap-2 font-medium">
                  <Globe className="w-4 h-4 text-agentlink-accent" />
                  Public Page
                </div>
                <div className="text-[11px] text-[#9E8E7A] mt-0.5 ml-6">
                  Anyone with the link can chat with your agent
                </div>
              </div>
              <Toggle
                checked={config.publicEnabled}
                onChange={(v) => update("publicEnabled", v)}
              />
            </div>
          </div>

          {/* Your link */}
          <div className="bg-[#F7F7F5] rounded-xl p-4">
            <div className="text-[10px] text-ink-500 uppercase tracking-widest mb-2 font-medium">
              Your Link
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 flex items-center gap-2 rounded-lg bg-white px-3 py-2.5 border border-black/[0.04] min-w-0">
                <ExternalLink className="w-3.5 h-3.5 text-[#D4A574] shrink-0" />
                <span className="font-mono text-[12px] text-ink-800 truncate font-medium">
                  {config.link}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="px-3.5 py-2.5 rounded-lg bg-agentlink-accent text-white text-[11px] flex items-center gap-1.5 hover:bg-[#D14A18] transition-colors shadow-sm font-medium shrink-0"
              >
                <Copy className="w-3 h-3" />
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          <Divider />

          {/* Profile */}
          <Section emoji="👤" title="Profile">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#F5E6D0] to-[#EDD9C4] flex items-center justify-center shrink-0 text-[13px] text-[#7B5F3D] font-medium">
                {initialsOf(config.profile.name)}
              </div>
              <div className="flex-1 space-y-2 min-w-0">
                <Field
                  label="Name"
                  value={config.profile.name}
                  onChange={(v) => updateProfile({ name: v })}
                />
                <Field
                  label="Title"
                  placeholder="SaaS Founder"
                  value={config.profile.title}
                  onChange={(v) => updateProfile({ title: v })}
                />
              </div>
            </div>
            <label className="text-[10px] text-ink-500 mb-1 block font-medium">Bio</label>
            <textarea
              rows={4}
              maxLength={200}
              placeholder="Brief description for your chat sidebar (max 200 chars)"
              value={config.profile.bio}
              onChange={(e) => updateProfile({ bio: e.target.value })}
              className="w-full bg-white rounded-lg px-3 py-2 text-[12px] outline-none focus:ring-2 focus:ring-[#E5511C]/10 resize-none transition-all border border-black/[0.04] text-[#44403C] placeholder:text-[#D6D3D1]"
            />
            <span className="text-[10px] text-[#C4C0BB] mt-1 block text-right tabular-nums">
              {bioLen}/200
            </span>
          </Section>

          <Divider />

          {/* Tags */}
          <Section emoji="🏷️" title="Tags">
            <div className="flex flex-wrap gap-1.5 mb-2">
              {config.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 bg-[#FFF3E6] text-[#9E7A54] px-2.5 py-1 rounded-lg text-[11px] border border-[#F5E6D0]/50 font-medium"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => removeTag(tag)}
                    className="hover:text-agentlink-accent transition-colors ml-0.5 text-[#D4A574]"
                    aria-label={`Remove ${tag}`}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
            <button
              type="button"
              className="bg-transparent text-[11px] outline-none text-[#D4A574] hover:text-[#9E7A54] font-medium"
            >
              + Add tag
            </button>
          </Section>

          <Divider />

          {/* Welcome Messages */}
          <Section emoji="💬" title="Welcome Messages">
            <p className="text-[10px] text-[#C4C0BB] mb-2 -mt-1">
              Shown when someone opens your chat
            </p>
            <div className="space-y-3">
              {config.welcomeMessages.map((msg, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="mt-2.5 text-[10px] text-[#D4A574] w-4 text-right shrink-0 font-semibold">
                    {i + 1}
                  </span>
                  <textarea
                    rows={2}
                    placeholder={`Welcome message ${i + 1}...`}
                    value={msg}
                    onChange={(e) => setWelcome(i, e.target.value)}
                    className="flex-1 bg-white rounded-lg px-3 py-2 text-[12px] outline-none focus:ring-2 focus:ring-[#E5511C]/10 resize-none transition-all border border-black/[0.04] text-[#44403C] placeholder:text-[#D6D3D1]"
                  />
                  <button
                    type="button"
                    onClick={() => removeWelcome(i)}
                    className="mt-2 text-[11px] text-[#D4A574] hover:text-agentlink-accent transition-colors"
                    aria-label="Remove message"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={addWelcome}
              className="mt-2 text-[11px] text-[#D4A574] hover:text-agentlink-accent transition-colors font-medium"
            >
              + Add message
            </button>
          </Section>

          <Divider />

          {/* Social */}
          <Section emoji="🔗" title="Social Links">
            <div className="space-y-2">
              <SocialField
                icon={Linkedin}
                placeholder="linkedin.com/in/..."
                value={config.social.linkedin}
                onChange={(v) => updateSocial({ linkedin: v })}
              />
              <SocialField
                icon={Twitter}
                placeholder="x.com/username"
                value={config.social.twitter}
                onChange={(v) => updateSocial({ twitter: v })}
              />
              <SocialField
                icon={Globe}
                placeholder="website.com"
                value={config.social.website}
                onChange={(v) => updateSocial({ website: v })}
              />
            </div>
          </Section>

          <button
            type="button"
            className="w-full rounded-lg bg-ink-800 py-2.5 text-[13px] text-white hover:bg-[#2A2622] transition-colors mt-2 font-medium"
          >
            Save changes
          </button>
        </div>
      </div>

      {/* ── Right: Live preview ─────────────────────────────── */}
      <div
        className="flex-1 hidden md:flex items-center justify-center p-6 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, rgb(250, 247, 242) 0%, rgb(245, 240, 232) 50%, rgb(255, 248, 242) 100%)"
        }}
      >
        <div className="w-full max-w-4xl">
          <div className="text-[10px] text-[#C4C0BB] uppercase tracking-widest mb-4 text-center font-medium">
            Live Preview
          </div>
          <PreviewCard config={config} />
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────── pieces ──────────────────────────── */

function Section({
  emoji,
  title,
  children
}: {
  emoji: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="text-[12px] text-ink-800 mb-2 flex items-center gap-1.5 font-medium">
        <span className="text-[13px]">{emoji}</span>
        {title}
      </div>
      {children}
    </div>
  );
}

function Divider() {
  return <div className="border-t border-black/[0.04]" />;
}

function Field({
  label,
  value,
  onChange,
  placeholder
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="text-[10px] text-ink-500 mb-1 block font-medium">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-white rounded-lg px-3 py-1.5 text-[12px] outline-none focus:ring-2 focus:ring-[#E5511C]/10 transition-all border border-black/[0.04] text-[#44403C] placeholder:text-[#D6D3D1]"
      />
    </div>
  );
}

function SocialField({
  icon: Icon,
  value,
  onChange,
  placeholder
}: {
  icon: typeof Globe;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <Icon className="w-4 h-4 text-[#D4A574] shrink-0" />
      <input
        type="url"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="flex-1 bg-white rounded-lg px-3 py-2 text-[12px] outline-none focus:ring-2 focus:ring-[#E5511C]/10 transition-all border border-black/[0.04] text-[#44403C] placeholder:text-[#D6D3D1]"
      />
    </div>
  );
}

function Toggle({
  checked,
  onChange
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="relative shrink-0"
    >
      <div
        className={cn(
          "w-10 h-[22px] rounded-full transition-colors",
          checked ? "bg-agentlink-accent" : "bg-[#E7E5E4]"
        )}
      >
        <div
          className={cn(
            "w-[18px] h-[18px] rounded-full bg-white shadow-sm absolute top-[2px] transition-all",
            checked ? "right-[2px]" : "left-[2px]"
          )}
        />
      </div>
    </button>
  );
}

/* ── live preview card (dark sidebar + chat) ── */
function PreviewCard({ config }: { config: GuestCardConfig }) {
  const previewTags = useMemo(() => config.tags.slice(0, 3), [config.tags]);
  const displayName = config.profile.name || "Your name";

  return (
    <div className="flex flex-row overflow-hidden rounded-2xl shadow-2xl shadow-neutral-200/60 bg-white sm:h-[520px]">
      {/* Dark sidebar */}
      <div className="shrink-0 bg-[#18181B] rounded-l-2xl overflow-hidden w-[280px] hidden sm:block">
        <div className="p-6 h-full flex flex-col">
          <div className="w-16 h-16 shrink-0 rounded-2xl mb-4 bg-gradient-to-br from-[#7B6B5A] to-[#5A4D40] flex items-center justify-center text-white text-[20px] font-semibold">
            {initialsOf(displayName)}
          </div>
          <div className="text-white font-semibold text-[16px] mb-0.5 truncate">
            {displayName}
          </div>
          <div className="text-gray-400 text-[13px] mb-3 truncate">
            {config.profile.title || "—"}
          </div>
          <div className="text-gray-500 text-[13px] leading-relaxed mb-4 break-words">
            {config.profile.bio || "Add a short bio to introduce yourself."}
          </div>
          <div className="flex flex-wrap gap-1.5 mb-4">
            {previewTags.map((t) => (
              <span
                key={t}
                className="bg-white/10 text-gray-300 px-2.5 py-1 rounded-lg text-[11px]"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="mt-auto">
            <span className="text-gray-500 text-[11px] flex items-center gap-1.5">
              <Globe className="w-3 h-3" strokeWidth={2} />
              {config.link}
            </span>
          </div>
        </div>
      </div>

      {/* Right chat */}
      <div className="flex-1 bg-white sm:rounded-r-2xl flex flex-col min-w-0">
        <div className="px-5 py-4 border-b border-gray-100">
          <div className="font-semibold text-[15px] text-ink-800">
            {displayName}&apos;s agent
          </div>
          <div className="text-[12px] text-ink-500">
            Ask me anything about working with {displayName}
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {config.welcomeMessages
            .filter((m) => m.trim().length > 0)
            .map((msg, i) => (
              <div key={i} className="flex justify-start">
                <div
                  className="bg-gray-50 text-gray-800 px-[13px] py-[9px] text-[14px] max-w-[85%]"
                  style={{ borderRadius: "4px 16px 16px" }}
                >
                  {msg}
                </div>
              </div>
            ))}
        </div>
        <div className="px-5 pb-4 pt-2">
          <div className="flex items-center bg-gray-50 rounded-xl px-4 py-3">
            <span className="text-ink-400 text-[14px] flex-1">Message...</span>
            <div className="w-7 h-7 bg-gray-800 rounded-lg flex items-center justify-center">
              <ArrowUp className="w-3.5 h-3.5 text-white" strokeWidth={2.5} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function initialsOf(name: string) {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0 || !parts[0]) return "·";
  const first = parts[0][0];
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}
