import type { MetricsSummary } from "@/lib/types";

export const MOCK_METRICS: MetricsSummary = {
  trustTier: "new",
  trustQuota: 50,
  trustProgress: 0,
  scores: {
    business: 100,
    personal: 100,
    appearances: 0,
    conversations: 0
  },
  funnel: [
    { stage: "Started", count: 1 },
    { stage: "Completed", count: 0 },
    { stage: "Matched", count: 0 },
    { stage: "Action", count: 0 }
  ],
  topCategories: [],
  levelUpTasks: [
    { id: "t1", label: "Fill out your business profile", done: true },
    { id: "t2", label: "Complete your personal profile", done: true },
    {
      id: "t3",
      label: "Get through your first 50 messages",
      helper: "Your agent will handle most of them automatically",
      done: false
    },
    {
      id: "t4",
      label: "Help your agent improve responses",
      helper: "Review conversations and give feedback",
      done: false
    },
    {
      id: "t5",
      label: "Share your public page link",
      helper: "Add it to your LinkedIn bio or email signature",
      done: false
    }
  ]
};
