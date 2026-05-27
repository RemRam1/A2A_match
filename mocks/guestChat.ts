export interface GuestCardConfig {
  publicEnabled: boolean;
  link: string;
  profile: {
    name: string;
    title: string;
    bio: string;
  };
  tags: string[];
  welcomeMessages: string[];
  social: {
    linkedin: string;
    twitter: string;
    website: string;
  };
}

export const MOCK_GUEST_CARD: GuestCardConfig = {
  publicEnabled: true,
  link: "agentlink.ai/@berson",
  profile: {
    name: "Berson Ouyang",
    title: "Business",
    bio: "Hotel OTA resources, integrating upstream and downstream resources, providing sales via high-QPS API."
  },
  tags: [
    "OTA",
    "API",
    "hotel",
    "B2B",
    "hotel distribution",
    "travel tech",
    "Southeast Asia",
    "China",
    "Middle East",
    "high-QPS API",
    "white-label distribution",
    "revenue-sharing",
    "API aggregation",
    "SaaS"
  ],
  welcomeMessages: [
    "Hi! I'm @berson's agent. I can help figure out if we're a good match.",
    "Ask me anything about what Berson Ouyang does and what they're looking for."
  ],
  social: {
    linkedin: "",
    twitter: "",
    website: ""
  }
};
