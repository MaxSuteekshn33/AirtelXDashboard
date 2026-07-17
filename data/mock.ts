// Single source of truth for all mock content on the Airtel Xstream One prototype.
// Nothing here calls a real API. Everything is static, editable data.

export type Platform = "netflix" | "prime" | "hotstar" | "sonyliv" | "livetv";

export const PLATFORM_META: Record<
  Platform,
  { label: string; color: string; textColor: string }
> = {
  netflix: { label: "NETFLIX", color: "#E50914", textColor: "#ffffff" },
  prime: { label: "PRIME VIDEO", color: "#00A8E1", textColor: "#00243c" },
  hotstar: { label: "JIOHOTSTAR", color: "#1F80E0", textColor: "#ffffff" },
  sonyliv: { label: "SONYLIV", color: "#F5F5F5", textColor: "#000000" },
  livetv: { label: "LIVE TV", color: "#E40000", textColor: "#ffffff" },
};

export type ContentType = "Movie" | "Series" | "Live" | "Match" | "Show";

export interface ContentItem {
  id: string;
  title: string;
  platform: Platform;
  type: ContentType;
  meta: string; // e.g. "2024 · Thriller" or "Live now"
  gradient: [string, string];
}

export const CONTENT_LIBRARY: ContentItem[] = [
  {
    id: "c1",
    title: "Crimson Border",
    platform: "netflix",
    type: "Series",
    meta: "2024 · Spy Thriller",
    gradient: ["#3a0000", "#0b0b0d"],
  },
  {
    id: "c2",
    title: "Monsoon Wedding Diaries",
    platform: "prime",
    type: "Series",
    meta: "2023 · Drama",
    gradient: ["#00344a", "#001420"],
  },
  {
    id: "c3",
    title: "India vs Australia, 3rd ODI",
    platform: "livetv",
    type: "Match",
    meta: "Live now · Cricket",
    gradient: ["#4a0000", "#120000"],
  },
  {
    id: "c4",
    title: "Kaun Banega Champion",
    platform: "hotstar",
    type: "Show",
    meta: "New episode · Game Show",
    gradient: ["#0d2a4a", "#001220"],
  },
  {
    id: "c5",
    title: "Silicon Dreams",
    platform: "sonyliv",
    type: "Series",
    meta: "2024 · Tech Drama",
    gradient: ["#2a2a2a", "#0a0a0a"],
  },
  {
    id: "c6",
    title: "The Last Deposition",
    platform: "netflix",
    type: "Movie",
    meta: "2024 · Legal Thriller",
    gradient: ["#3a0000", "#0b0b0d"],
  },
  {
    id: "c7",
    title: "Made in Meerut",
    platform: "prime",
    type: "Movie",
    meta: "2023 · Comedy",
    gradient: ["#00344a", "#001420"],
  },
  {
    id: "c8",
    title: "Star Sports Select — F1 Qualifying",
    platform: "livetv",
    type: "Live",
    meta: "Live now · Motorsport",
    gradient: ["#4a0000", "#120000"],
  },
  {
    id: "c9",
    title: "Ramayana: The Animated Epic",
    platform: "hotstar",
    type: "Series",
    meta: "2024 · Mythology",
    gradient: ["#0d2a4a", "#001220"],
  },
  {
    id: "c10",
    title: "Mumbai Nights",
    platform: "sonyliv",
    type: "Series",
    meta: "2023 · Crime",
    gradient: ["#2a2a2a", "#0a0a0a"],
  },
  {
    id: "c11",
    title: "Cosmic Curry",
    platform: "netflix",
    type: "Show",
    meta: "2024 · Reality Cooking",
    gradient: ["#3a0000", "#0b0b0d"],
  },
  {
    id: "c12",
    title: "Southbound Express",
    platform: "prime",
    type: "Movie",
    meta: "2022 · Action",
    gradient: ["#00344a", "#001420"],
  },
];

export interface ContinueWatchingItem extends ContentItem {
  progress: number; // 0-100
}

export const CONTINUE_WATCHING: ContinueWatchingItem[] = [
  { ...CONTENT_LIBRARY[0], progress: 62 },
  { ...CONTENT_LIBRARY[3], progress: 24 },
  { ...CONTENT_LIBRARY[6], progress: 88 },
  { ...CONTENT_LIBRARY[9], progress: 41 },
  { ...CONTENT_LIBRARY[2], progress: 15 },
];

// ---------- Xtelify Play (Cloud Gaming) ----------

export interface Game {
  id: string;
  title: string;
  genre: string;
  badge: "AAA" | "Casual" | "Multiplayer";
  gradient: [string, string];
}

export const GAME_LIBRARY: Game[] = [
  { id: "g1", title: "Rift Protocol", genre: "Open-world shooter", badge: "AAA", gradient: ["#3a0000", "#0b0b0d"] },
  { id: "g2", title: "Chakra Racer X", genre: "Arcade racing", badge: "Casual", gradient: ["#4a2600", "#0b0b0d"] },
  { id: "g3", title: "Fort Siege Royale", genre: "Battle royale", badge: "Multiplayer", gradient: ["#003a2a", "#0b0b0d"] },
  { id: "g4", title: "Mystic Bazaar", genre: "Puzzle adventure", badge: "Casual", gradient: ["#2a0040", "#0b0b0d"] },
  { id: "g5", title: "Steel Kingdoms", genre: "Strategy RTS", badge: "AAA", gradient: ["#0a2a4a", "#0b0b0d"] },
  { id: "g6", title: "Neon Cricket League", genre: "Sports sim", badge: "Multiplayer", gradient: ["#4a0000", "#0b0b0d"] },
  { id: "g7", title: "Sky Temple Run", genre: "Endless runner", badge: "Casual", gradient: ["#003a3a", "#0b0b0d"] },
  { id: "g8", title: "Ashwood Legends", genre: "RPG", badge: "AAA", gradient: ["#3a3a00", "#0b0b0d"] },
];

// ---------- XR Rooms ----------

export interface XRRoom {
  id: string;
  title: string;
  description: string;
  gradient: [string, string, string];
  avatars: string[];
}

export const XR_ROOMS: XRRoom[] = [
  {
    id: "xr1",
    title: "Virtual Stadium",
    description: "Watch the match from a front-row seat that doesn't exist. Pick your angle, hear the crowd.",
    gradient: ["#3a0000", "#7a0000", "#0b0b0d"],
    avatars: ["Dad", "Maya", "Arjun"],
  },
  {
    id: "xr2",
    title: "Concert Arena",
    description: "Front row at a sold-out show, from your living room. Lights, bass, the works.",
    gradient: ["#1a0040", "#4a0080", "#0b0b0d"],
    avatars: ["Riya", "Dad", "Amit"],
  },
  {
    id: "xr3",
    title: "Virtual Showroom",
    description: "Walk around a car you're thinking of buying before you ever visit a dealership.",
    gradient: ["#002a3a", "#00506e", "#0b0b0d"],
    avatars: ["Mom", "Arjun"],
  },
];

// ---------- AI Concierge (Sathi) ----------

export interface SathiPrompt {
  id: string;
  chip: string;
  response: string;
  cards?: ContentItem[];
}

export const SATHI_PROMPTS: SathiPrompt[] = [
  {
    id: "p1",
    chip: "Movie night for family of 4",
    response:
      "Got it. Here's a mix everyone can agree on tonight: something light for the kids first, then a drama for after they're asleep. I've queued all three across your apps.",
    cards: [CONTENT_LIBRARY[10], CONTENT_LIBRARY[6], CONTENT_LIBRARY[0]],
  },
  {
    id: "p2",
    chip: "Set 2hr limit for kids profile",
    response:
      "Done. Arjun's profile now has a 2 hour daily limit starting today. He'll get a 10 minute warning before the screen locks. You can adjust this anytime from Home Command.",
  },
  {
    id: "p3",
    chip: "Recap last night's match",
    response:
      "India won by 6 wickets. Kohli top-scored with 78 off 64 balls. Here's the highlights reel and the full replay if you want to catch what you missed.",
    cards: [CONTENT_LIBRARY[2]],
  },
];

// ---------- Play & Earn ----------

export const COINS_BALANCE = 4280;

export interface StreakDay {
  day: string;
  done: boolean;
}

export const WEEKLY_STREAK: StreakDay[] = [
  { day: "Mon", done: true },
  { day: "Tue", done: true },
  { day: "Wed", done: true },
  { day: "Thu", done: true },
  { day: "Fri", done: false },
  { day: "Sat", done: false },
  { day: "Sun", done: false },
];

export const LIVE_QUIZ = {
  question: "Predict the next wicket",
  reward: 50,
  subtext: "India vs Australia, 3rd ODI · Over 34.2",
};

export interface LeaderboardEntry {
  rank: number;
  name: string;
  coins: number;
  isYou?: boolean;
}

export const LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, name: "Priya M.", coins: 6840 },
  { rank: 2, name: "Rohan K.", coins: 5920 },
  { rank: 3, name: "You", coins: 4280, isYou: true },
  { rank: 4, name: "Arjun S.", coins: 3610 },
  { rank: 5, name: "Neha T.", coins: 2990 },
];

// ---------- Home Command ----------

export interface SmartToggle {
  id: string;
  label: string;
  defaultOn: boolean;
}

export const SMART_TOGGLES: SmartToggle[] = [
  { id: "lights", label: "Living Room Lights", defaultOn: true },
  { id: "ac", label: "Bedroom AC", defaultOn: false },
  { id: "lock", label: "Front Door Lock", defaultOn: true },
];

export const SHIELD_STATUS = {
  threatsBlocked: 3,
  window: "this week",
};

// ---------- Live TV Guide (EPG) ----------

export interface EPGChannel {
  id: string;
  name: string;
  genre: string;
  nowPlaying: string;
  progress: number; // 0-100
  next: string;
}

export const EPG_CHANNELS: EPGChannel[] = [
  { id: "e1", name: "STAR SPORTS 1", genre: "Sports", nowPlaying: "IND vs AUS, 3rd ODI", progress: 54, next: "Post-match analysis" },
  { id: "e2", name: "SONY MAX", genre: "Movies", nowPlaying: "Southbound Express", progress: 30, next: "Made in Meerut" },
  { id: "e3", name: "COLORS", genre: "Entertainment", nowPlaying: "Kaun Banega Champion", progress: 70, next: "Family Drama Hour" },
  { id: "e4", name: "ZEE NEWS", genre: "News", nowPlaying: "9 PM Bulletin", progress: 12, next: "Market Watch" },
  { id: "e5", name: "DISCOVERY", genre: "Documentary", nowPlaying: "Deep Ocean Giants", progress: 45, next: "Engineering Marvels" },
  { id: "e6", name: "MTV BEATS", genre: "Music", nowPlaying: "Top 20 Countdown", progress: 88, next: "Retro Hour" },
  { id: "e7", name: "STAR PLUS", genre: "Entertainment", nowPlaying: "Ramayana Special", progress: 20, next: "Saas Bahu Saga" },
  { id: "e8", name: "ANIMAL PLANET", genre: "Wildlife", nowPlaying: "Tigers of Ranthambore", progress: 63, next: "Into the Wild" },
  { id: "e9", name: "SONY SIX", genre: "Sports", nowPlaying: "Premier League Highlights", progress: 40, next: "F1 Qualifying" },
  { id: "e10", name: "HISTORY TV18", genre: "History", nowPlaying: "Ancient Empires", progress: 77, next: "Lost Civilisations" },
];

// ---------- Plans ----------

export interface Plan {
  id: string;
  name: string;
  monthlyPrice: number;
  tagline: string;
  features: string[];
  popular?: boolean;
}

export const PLANS: Plan[] = [
  {
    id: "entertain",
    name: "Entertain",
    monthlyPrice: 699,
    tagline: "Everything to watch, nothing to juggle.",
    features: [
      "Xstream Box included",
      "350+ Live TV channels (DTH)",
      "5 OTT apps bundled",
      "One search, one bill",
    ],
  },
  {
    id: "play",
    name: "Play",
    monthlyPrice: 999,
    tagline: "Add a games console. Minus the console.",
    features: [
      "Everything in Entertain",
      "Xtelify cloud gaming",
      "2x Xstream Coins",
      "No extra hardware needed",
    ],
    popular: true,
  },
  {
    id: "infinity",
    name: "Infinity",
    monthlyPrice: 1499,
    tagline: "The whole home, on one bill.",
    features: [
      "Everything in Play",
      "XR Rooms (AR/VR)",
      "Home Command hub",
      "Family AI profiles with Sathi",
    ],
  },
];

export const ANNUAL_MONTHS_FREE = 2;

// ---------- Why Airtel Wins ----------

export type ComparisonValue = true | false | "partial";

export interface ComparisonRow {
  feature: string;
  xstreamOne: ComparisonValue;
  streamingStick: ComparisonValue;
  gamingConsole: ComparisonValue;
  smartDisplay: ComparisonValue;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: "Content aggregation (DTH + OTT)",
    xstreamOne: true,
    streamingStick: "partial",
    gamingConsole: false,
    smartDisplay: false,
  },
  {
    feature: "Cloud gaming, no console",
    xstreamOne: true,
    streamingStick: false,
    gamingConsole: "partial",
    smartDisplay: false,
  },
  {
    feature: "AR / VR rooms",
    xstreamOne: true,
    streamingStick: false,
    gamingConsole: "partial",
    smartDisplay: false,
  },
  {
    feature: "AI family concierge",
    xstreamOne: true,
    streamingStick: false,
    gamingConsole: false,
    smartDisplay: "partial",
  },
  {
    feature: "Smart home hub",
    xstreamOne: true,
    streamingStick: false,
    gamingConsole: false,
    smartDisplay: true,
  },
  {
    feature: "One bill for everything",
    xstreamOne: true,
    streamingStick: false,
    gamingConsole: false,
    smartDisplay: false,
  },
];

export const COMPARISON_COLUMNS = [
  { key: "xstreamOne", label: "Xstream One" },
  { key: "streamingStick", label: "Streaming Stick" },
  { key: "gamingConsole", label: "Gaming Console" },
  { key: "smartDisplay", label: "Smart Display" },
] as const;

// ---------- /tv launcher ----------

export const TV_NAV_ITEMS = ["Home", "Live TV", "Games", "XR", "Sathi", "Home Command"] as const;

export interface TVRail {
  id: string;
  title: string;
  items: ContentItem[];
}

export const TV_RAILS: TVRail[] = [
  { id: "r1", title: "Continue Watching", items: CONTINUE_WATCHING },
  { id: "r2", title: "Live Now", items: CONTENT_LIBRARY.filter((c) => c.type === "Live" || c.type === "Match") },
  { id: "r3", title: "Trending on Netflix", items: CONTENT_LIBRARY.filter((c) => c.platform === "netflix") },
  { id: "r4", title: "Popular on Prime Video", items: CONTENT_LIBRARY.filter((c) => c.platform === "prime") },
  { id: "r5", title: "New on JioHotstar", items: CONTENT_LIBRARY.filter((c) => c.platform === "hotstar") },
];
