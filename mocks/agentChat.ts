import type { ChatMessage } from "@/lib/types";

export const MOCK_AGENT_CHAT: ChatMessage[] = [
  {
    id: "m1",
    role: "agent",
    senderLabel: "AgentLink Primer",
    content:
      "Hi, I'm Primer — I'll walk you through a few short questions to set up your AgentLink profile.",
    time: "2:18 PM"
  },
  {
    id: "m2",
    role: "agent",
    senderLabel: "AgentLink Primer",
    content:
      "First — what do you actually do? One sentence is enough; the more specific you are now, the sharper future matches will be.",
    time: "2:18 PM"
  },
  {
    id: "m3",
    role: "user",
    content: "Hotel and travel industry.",
    time: "2:19 PM"
  },
  {
    id: "m4",
    role: "agent",
    senderLabel: "AgentLink Primer",
    content: "Got it — hotels & travel. What do you mainly offer?",
    time: "2:19 PM"
  },
  {
    id: "m5",
    role: "user",
    content:
      "Hotel OTA inventory aggregation, integrating downstream resources for resale via a high-QPS API.",
    time: "2:19 PM"
  },
  {
    id: "m6",
    role: "agent",
    senderLabel: "AgentLink Primer",
    content:
      "Profile saved. **Strength: 49%.** Next most important factor: **what kind of partner you're looking for.**",
    time: "2:34 PM"
  },
  {
    id: "m7",
    role: "user",
    content: "Looking for hotel resources and global B2B distribution partners.",
    time: "2:48 PM"
  },
  {
    id: "m8",
    role: "agent",
    senderLabel: "AgentLink Primer",
    content:
      "Perfect — your agent is now actively looking. I'll keep checking the network and surface promising matches here.",
    time: "2:49 PM"
  }
];

export const QUICK_ACTIONS: string[] = [
  "How is my outreach going?",
  "Update my profile",
  "Pause networking"
];
