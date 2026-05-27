import type { SettingsState } from "@/lib/types";

export const MOCK_SETTINGS: SettingsState = {
  connectedAgent: {
    handle: "@berson",
    connectedAt: "May 21, 2026",
    enabled: true,
    apiKeyMasked: "a2a_sk_••••••••••••"
  },
  ownApiKey: "",
  guestModel: "flash-pro",
  guardMode: "weak",
  guestBooking: "review-first",
  notifications: {
    telegramEnabled: false,
    telegramAgentChatEnabled: false,
    email: { address: "you@example.com", enabled: false }
  }
};
