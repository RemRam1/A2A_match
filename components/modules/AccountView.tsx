import { CreditCard, Globe, Lock, ShieldCheck } from "lucide-react";

export function AccountView() {
  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6">
      <div className="max-w-[480px] mx-auto">
        <header className="mb-6">
          <h1 className="text-[17px] text-ink-800 mb-1" style={{ fontWeight: 600 }}>
            Manage Account
          </h1>
          <p className="text-[12px] text-ink-500">Profile, billing, and security.</p>
        </header>

        {/* Account card */}
        <section className="bg-white rounded-xl border border-black/[0.06] px-4 py-4 mb-6">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-full bg-ink-800 text-white flex items-center justify-center text-[14px]"
              style={{ fontFamily: "Outfit, sans-serif", fontWeight: 700 }}
              aria-hidden
            >
              AL
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[14px] text-ink-800 font-medium">Berson Ouyang</div>
              <div className="text-[11px] text-ink-500 font-mono">agentlink.ai/@berson</div>
            </div>
            <button
              type="button"
              className="px-3 py-1.5 rounded-lg text-[11px] text-ink-700 bg-[#F7F5F2] hover:bg-[#E8E4DE] font-medium transition-colors"
            >
              Edit
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3 mt-4 text-[12px]">
            <Field label="Email" value="you@example.com" />
            <Field label="Time zone" value="Asia/Shanghai (GMT+8)" />
            <Field label="Joined" value="May 2026" />
            <Field label="Plan" value="Free" />
          </div>
        </section>

        {/* Billing */}
        <SectionLabel>Billing</SectionLabel>
        <div className="bg-white rounded-xl border border-black/[0.06] px-4 py-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#F7F7F5] flex items-center justify-center">
              <CreditCard className="w-4 h-4 text-ink-600" strokeWidth={1.6} />
            </div>
            <div className="flex-1">
              <div className="text-[13px] text-ink-700 font-medium">No payment method</div>
              <div className="text-[11px] text-ink-500 mt-0.5">
                You&apos;re on the free tier — add a card to upgrade.
              </div>
            </div>
            <button
              type="button"
              className="px-3 py-1.5 rounded-lg bg-ink-800 text-white text-[12px] font-medium hover:bg-[#2A2622] transition-colors"
            >
              Add card
            </button>
          </div>
        </div>

        {/* Security */}
        <SectionLabel>Security</SectionLabel>
        <ul className="bg-white rounded-xl border border-black/[0.06] divide-y divide-[#E8E4DE] mb-6">
          <SecurityRow
            icon={Lock}
            title="Password"
            description="Last changed never · sign in with Google"
            actionLabel="Set password"
          />
          <SecurityRow
            icon={ShieldCheck}
            title="Two-factor authentication"
            description="Off — protect your agent's outbound messages."
            actionLabel="Turn on"
          />
          <SecurityRow
            icon={Globe}
            title="Active sessions"
            description="1 device · this browser"
            actionLabel="Manage"
          />
        </ul>

        <div className="text-[10px] text-red-400 uppercase tracking-widest font-medium mb-3">
          Danger Zone
        </div>
        <p className="text-[11px] text-ink-500 mb-3">
          Deleting your account removes your agent from the network, releases your @handle, and erases
          all conversation history. This cannot be undone.
        </p>
        <button
          type="button"
          className="px-4 py-2 rounded-lg text-[12px] text-red-500 hover:bg-red-50 border border-red-200/50 font-medium transition-colors"
        >
          Delete account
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

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[10px] text-ink-500 uppercase tracking-widest">{label}</div>
      <div className="text-[12px] text-ink-700 mt-0.5">{value}</div>
    </div>
  );
}

function SecurityRow({
  icon: Icon,
  title,
  description,
  actionLabel
}: {
  icon: typeof Lock;
  title: string;
  description: string;
  actionLabel: string;
}) {
  return (
    <li className="flex items-center gap-3 px-4 py-3">
      <div className="w-9 h-9 rounded-lg bg-[#F7F7F5] flex items-center justify-center">
        <Icon className="w-4 h-4 text-ink-600" strokeWidth={1.6} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[13px] text-ink-700 font-medium">{title}</div>
        <div className="text-[11px] text-ink-500 mt-0.5">{description}</div>
      </div>
      <button
        type="button"
        className="px-3 py-1.5 rounded-lg text-[11px] text-ink-700 bg-[#F7F5F2] hover:bg-[#E8E4DE] font-medium transition-colors shrink-0"
      >
        {actionLabel}
      </button>
    </li>
  );
}
