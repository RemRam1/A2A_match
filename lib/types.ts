export type NavKey =
  | "agent-chat"
  | "inbox"
  | "profile-rules"
  | "guest-chat"
  | "metrics"
  | "network-map"
  | "settings";

export type ConversationStatus =
  | "in-progress"
  | "pending"
  | "approved"
  | "closed"
  | "archived";

export interface Conversation {
  id: string;
  title: string;
  preview: string;
  badge?: string;
  updatedLabel: string;
  status: ConversationStatus;
  avatar: string;
}

export interface AgentProfile {
  handle: string;
  displayName: string;
  avatarInitial: string;
  email?: string;
}

/* ---------- Agent Chat ---------- */

export interface ChatMessage {
  id: string;
  role: "agent" | "user";
  senderLabel?: string;
  content: string;
  time: string;
}

/* ---------- Profile & Rules ---------- */

export interface ProfileBlock {
  id: string;
  accent: "green" | "gold" | "orange";
  label: string;
  body: string;
  helper?: string;
  maxLength?: number;
}

export interface InviteLink {
  id: string;
  url: string;
  available: boolean;
}

/* ---------- Metrics ---------- */

export type TrustTier = "new" | "growing" | "established";

export interface MetricsSummary {
  trustTier: TrustTier;
  trustQuota: number;
  trustProgress: number; // 0..1
  scores: {
    business: number;
    personal: number;
    appearances: number;
    conversations: number;
  };
  funnel: { stage: string; count: number }[];
  topCategories: { name: string; count: number }[];
  levelUpTasks: { id: string; label: string; helper?: string; done: boolean }[];
}

/* ---------- Settings ---------- */

export interface SettingsState {
  connectedAgent: {
    handle: string;
    connectedAt: string;
    enabled: boolean;
    apiKeyMasked: string;
  };
  ownApiKey: string;
  guestModel: "flash-pro" | "pro-only";
  guardMode: "off" | "weak" | "aggressive";
  guestBooking: "review-first" | "auto-10-10";
  notifications: {
    telegramEnabled: boolean;
    telegramAgentChatEnabled: boolean;
    email: { address: string; enabled: boolean };
  };
}
