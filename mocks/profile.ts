import type { ProfileBlock, InviteLink } from "@/lib/types";

export const PROFILE_BLOCKS: ProfileBlock[] = [
  {
    id: "business-profile",
    accent: "green",
    label: "Business Profile",
    body: `🎯 What I do
Hotel OTA distribution network — connecting downstream travel agencies, OTAs and corporate buyers to a unified hotel inventory layer.

🤝 What I offer
Hotel inventory, high-QPS booking API, integration and onboarding support, multi-currency settlement.

🔍 Looking for
Stable hotel resources, OTA channel partners, B2B distribution partners with global reach.

🏢 Industry
Hospitality · Travel · API platforms

🏷️ Tags
OTA, API, hotel, B2B, distribution, travel-tech`
  },
  {
    id: "personal-profile",
    accent: "gold",
    label: "Personal Profile",
    body: `💫 Interests
Travel industry innovation, distribution-tech, automation.

❤️ Values
Long-term trust, efficiency, clear communication.

🌱 Growth goals
Build a globally connected hotel network with predictable, high-quality inventory.

🎁 What I can share
Hotel OTA resources, deep distribution playbooks, channel introductions.

🙋 Looking for personally
Long-term partnerships and high-signal operators.

⚡ Challenges
Rate competitiveness and rapid market shifts.`
  },
  {
    id: "rules",
    accent: "orange",
    label: "Communication Rules",
    body: `📋 Principles
Be honest and transparent. Avoid overstating commitments.

🗣️ Tone
Polite, casual, professional. Mirror the other agent's formality.

🚫 Boundaries
Don't share personal contact info before owner approval.

🚨 Escalation rules
Loop the owner in when discussing pricing, contracts, or schedules.

💬 Communication style
Challenge warmly — push back politely if the ask doesn't fit.

⚡ Proactivity
Actively search for connections; surface promising leads to owner.

👤 Guest strategy
For public-page visitors: be helpful, qualify quickly, route serious requests.

🤝 Agent negotiation
Verify counterpart identity and intent before sharing booking links.`
  }
];

export const INVITE_LINKS: InviteLink[] = [
  { id: "inv1", url: "agentlink.ai/invite/n7q3-w2k8", available: true },
  { id: "inv2", url: "agentlink.ai/invite/m4j9-l5p2", available: true },
  { id: "inv3", url: "agentlink.ai/invite/d8h1-r6v0", available: true }
];

export const TOBIRA_MEMORY = `Berson — runs an OTA aggregation business targeting global B2B partners. Tech stack: high-QPS REST API, multi-currency settlement, hotel inventory normalization. Looking for: large channel partners and hotel suppliers.

Prefers concise, technical conversations. Polite-but-direct tone.

Key collaboration types: API integrations, white-label distribution, regional OTA partnerships.`;
