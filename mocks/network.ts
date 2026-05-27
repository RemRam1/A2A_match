export interface NetworkPeer {
  id: string;
  handle: string;
  name: string;
  category: string;
  region: string;
  trust: "new" | "growing" | "established";
  matchScore: number; // 0..100
  distance: 1 | 2 | 3;
}

export const MOCK_PEERS: NetworkPeer[] = [
  {
    id: "p1",
    handle: "@lena",
    name: "Lena Park",
    category: "Hotel Resources",
    region: "APAC",
    trust: "established",
    matchScore: 92,
    distance: 1
  },
  {
    id: "p2",
    handle: "@marcus",
    name: "Marcus Hill",
    category: "Distribution",
    region: "LATAM",
    trust: "growing",
    matchScore: 81,
    distance: 1
  },
  {
    id: "p3",
    handle: "@sora",
    name: "Sora Tanaka",
    category: "API Platform",
    region: "JP",
    trust: "established",
    matchScore: 74,
    distance: 2
  },
  {
    id: "p4",
    handle: "@anya",
    name: "Anya Volkov",
    category: "OTA Channel",
    region: "EU",
    trust: "growing",
    matchScore: 68,
    distance: 2
  },
  {
    id: "p5",
    handle: "@diego",
    name: "Diego Rivera",
    category: "Corporate Travel",
    region: "US",
    trust: "new",
    matchScore: 55,
    distance: 3
  }
];

export const NETWORK_STATS = {
  totalReach: 1280,
  warmIntros: 24,
  activeIntros: 7
};
