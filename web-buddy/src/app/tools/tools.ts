import type { CSSProperties } from "react";
import { GITHUB_URL } from "../constants";

type Access = "invite" | "limited";

export interface Tool {
  slug: string;
  name: string;
  tagline?: string;
  // The words people would type into a search engine to find this tool,
  // used after the name in the page's <title> in place of the tagline
  // ("PowerTrailBuddy - Geocache Power Trail Finder | nobuddy.org"). Keep
  // it short: createMetadata drops it when the title would pass
  // MAX_TITLE_LENGTH.
  searchTitle?: string;
  description: string;
  logo: string;
  // The app's own colour: logo tile, "Buddy" in the name, picture shadow and
  // main button. This is the only place it is defined; appColor() hands it
  // to the page. `onLight` is the same hue, dark enough to be read as text
  // on the light theme's paper (4.5:1); `base` is readable on the dark one.
  color: { base: string; onLight: string };
  // Draws an extra dark line around a logo that looks faint on its tile.
  logoOutline?: boolean;
  // The picture on the home page's card. Tools without one get a small card.
  shot?: { src: string; alt: string };
  previewImage?: string;
  // Real pixel dimensions of previewImage, used for the og:image /
  // twitter:image width and height. Omit when previewImage is unset (the
  // default fallback image's dimensions apply instead).
  previewImageWidth?: number;
  previewImageHeight?: number;
  tags: string[];
  github: string;
  // The tool's actual hosted app, when it has one - distinct from its
  // /tools/{slug} page here. Omit rather than link a stale/broken deploy.
  liveUrl?: string;
  status: "ready" | "coming_soon" | "discontinued";
  // One line for the catalog card. Kept short on purpose: it has to fit a
  // phone-width card without pushing the action row off the first screen.
  summary: string;
  // Where a ready tool runs; decides its catalog group. Tools that are not
  // "ready" are grouped by status instead (see getCatalog).
  runs: "browser" | "device" | "selfhost";
  // Short platform label for the card chip and the tool page's fact strip.
  platform: string;
  // A web app with a manifest and a service worker: it runs in the browser as
  // it is, and a phone can also install it.
  installable?: true;
  // Overrides the default primary action (liveUrl -> "Open app", otherwise
  // "View on GitHub") for tools that are downloaded rather than opened.
  action?: { label: string; href: string };
  // Who can use the hosted app. "invite" means sign-in only works for
  // accounts the owner has enabled, whatever the sign-in provider is; say
  // so wherever the app is offered, or "Open app" promises too much.
  // "limited" means anyone can sign in while accounts last.
  access?: Access;
  // Extra label/value pairs for the tool page's fact strip.
  facts?: { label: string; value: string }[];
}

// True for any tool with a real /tools/{slug} page that should be tested,
// indexed, and linked to internally — "ready" (actively shipped) and
// "discontinued" (kept visible, no longer maintained) both qualify;
// "coming_soon" tools have no page yet and only link out to GitHub.
export function hasOwnPage(tool: Tool): boolean {
  return tool.status === "ready" || tool.status === "discontinued";
}

// Spread onto an element to give everything inside it the app's colours
// (see [data-app-color] in globals.css).
export function appColor(tool: Tool): {
  "data-app-color": string;
  style: CSSProperties;
} {
  return {
    "data-app-color": tool.slug,
    style: {
      "--app": tool.color.base,
      "--app-on-light": tool.color.onLight,
    } as CSSProperties,
  };
}

// In catalog order: within a group, the home page shows them as listed here.
export const tools: Tool[] = [
  {
    slug: "collectionbuddy",
    color: { base: "#ff9f66", onLight: "#ae5615" },
    shot: {
      src: "/images/collection-buddy/showcase.webp",
      alt: "Collection grid, map and photo lookup",
    },
    summary: "A catalog for the things you collect: stamps, coins, anything.",
    runs: "browser",
    platform: "Web app",
    installable: true,
    access: "invite",
    facts: [
      { label: "Sign-in", value: "Google, then a passkey" },
      { label: "Your data", value: "Export it, or delete your account" },
      { label: "Languages", value: "English, German" },
    ],
    name: "CollectionBuddy",
    searchTitle: "Stamp & Coin Catalog App",
    tagline: "A tool to organize and track your collected items",
    description:
      "A web-app catalog for your collected items. Organize and track stamps, coins, or any collectibles with an elegant interface.",
    logo: "/logos/collection.svg",
    previewImage: "/logos/collection_preview.webp",
    previewImageWidth: 1200,
    previewImageHeight: 630,
    tags: [
      "Collections",
      "web-app",
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "Tailwind CSS",
    ],
    github: `${GITHUB_URL}/CollectionBuddy`,
    liveUrl: "https://collection.nobuddy.org",
    status: "ready",
  },
  {
    slug: "bikebuddy",
    color: { base: "#3d91f5", onLight: "#1570d1" },
    shot: {
      src: "/images/bike-buddy/trip.webp",
      alt: "Five day motorbike trip through the Dolomites",
    },
    summary: "Your GPX tours and photos on a map, plus a planner for motorbike routes and trips.",
    runs: "browser",
    platform: "Web app",
    installable: true,
    access: "limited",
    facts: [
      { label: "Sign-in", value: "Microsoft account" },
      { label: "Your data", value: "Export it, or delete your account" },
      { label: "Languages", value: "English, German + 5 more" },
    ],
    name: "BikeBuddy",
    searchTitle: "GPX Ride Map & Route Planner",
    tagline: "Your ride, your routes, your memories",
    description:
      "Upload GPX tours, see them on a map with your photos, and plan motorbike routes and multi-day trips with weather. Powered by Azure Functions and Cosmos DB.",
    logo: "/logos/bike.svg",
    previewImage: "/logos/bike_preview.webp",
    previewImageWidth: 1280,
    previewImageHeight: 800,
    tags: ["Cycling", "Motorcycling", "Route planner", "Trip planner", "GPX", "Azure", "Serverless"],
    github: `${GITHUB_URL}/BikeBuddy`,
    liveUrl: "https://bike.nobuddy.org",
    status: "ready",
  },
  {
    slug: "pixelbuddy",
    color: { base: "#b18cff", onLight: "#7f58c6" },
    shot: {
      src: "/images/pixel-buddy/home.webp",
      alt: "Three pixel art home screens",
    },
    summary:
      "An Android launcher that turns your home screen into a calm pixel-art game, with retro worlds and a pet.",
    runs: "device",
    platform: "Android 10+",
    action: {
      label: "Get the APK",
      href: `${GITHUB_URL}/PixelBuddy/releases/latest`,
    },
    facts: [
      { label: "Price", value: "Free" },
      { label: "Privacy", value: "No ads, no tracking, no accounts" },
      { label: "Network", value: "Only the optional weather" },
      { label: "Languages", value: "English, German" },
    ],
    name: "PixelBuddy",
    searchTitle: "Pixel Art Android Launcher",
    tagline: "A calm, retro pixel-art home screen",
    description:
      "An Android launcher that turns your home screen into a calm, retro pixel-art game screen: a pixel clock, your battery as an HP bar, icons redrawn in pixels or neon lines, 13 retro worlds and a pixel pet. No ads, no tracking, no accounts.",
    logo: "/logos/pixel.svg",
    previewImage: "/logos/pixel_preview.webp",
    previewImageWidth: 1200,
    previewImageHeight: 630,
    tags: [
      "Android",
      "Launcher",
      "Pixel Art",
      "Kotlin",
      "Jetpack Compose",
      "Privacy",
      "Mobile",
    ],
    github: `${GITHUB_URL}/PixelBuddy`,
    status: "ready",
  },
  {
    slug: "powertrailbuddy",
    color: { base: "#34ab45", onLight: "#098226" },
    shot: {
      src: "/images/powertrail-buddy/trail.webp",
      alt: "Power trail on a map with walk details",
    },
    summary:
      "Finds geocache power trails in your Pocket Query and guides you along one.",
    runs: "browser",
    platform: "Web app · offline",
    installable: true,
    facts: [
      { label: "Privacy", value: "No login, no server, no tracking" },
      { label: "Network", value: "Map tiles; routing only if you turn it on" },
      { label: "Languages", value: "English, German" },
    ],
    name: "PowerTrailBuddy",
    searchTitle: "Geocache Power Trail Finder",
    tagline: "Find and walk power trails",
    description:
      "Finds the geocache power trails hiding in your own Pocket Query, ranks them by caches per hour and guides you through one on foot. Installable, works offline, and nothing leaves your device unasked.",
    logo: "/logos/powertrail.webp",
    previewImage: "/logos/powertrail_preview.webp",
    previewImageWidth: 1024,
    previewImageHeight: 1024,
    tags: [
      "Geocaching",
      "Maps",
      "Navigation",
      "Trails",
      "PWA",
      "Next.js",
      "Outdoor",
    ],
    github: `${GITHUB_URL}/PowerTrailBuddy`,
    liveUrl: "https://powertrail.nobuddy.org",
    status: "ready",
  },
  {
    slug: "peekbuddy",
    color: { base: "#2a9db0", onLight: "#0d7c8d" },
    shot: {
      src: "/images/peek-buddy/grid-light.png",
      alt: "Log of file changes",
    },
    summary: "Watches your folders and logs every change in real time.",
    runs: "device",
    platform: "Windows 11",
    action: {
      label: "Get it on GitHub",
      href: `${GITHUB_URL}/PeekBuddy/releases`,
    },
    facts: [
      { label: "Privacy", value: "The log never leaves your disk" },
      { label: "Network", value: "None, it makes no connections" },
      { label: "Rights", value: "No admin rights needed" },
    ],
    name: "PeekBuddy",
    searchTitle: "Folder Change Monitor for Windows",
    tagline: "See every change in your folders",
    description:
      "Silently watches your folders and logs every change in real time. This way you detect all changes on your system.",
    logo: "/logos/peek.svg",
    previewImage: "/images/peek-buddy/grid-light.png",
    previewImageWidth: 1384,
    previewImageHeight: 792,
    tags: [
      "Rust",
      "Windows",
      "Desktop",
      "Filesystem",
      "Monitoring",
      "egui",
      "SQLite",
      "Tools",
    ],
    github: `${GITHUB_URL}/PeekBuddy`,
    status: "ready",
  },
  {
    slug: "exposurebuddy",
    color: { base: "#d44ff0", onLight: "#b62cd2" },
    shot: {
      src: "/images/exposure-buddy/before-after.webp",
      alt: "Ice rink before and after stacking",
    },
    summary:
      "Stacks a burst of phone photos into one long exposure, right in your browser.",
    runs: "browser",
    platform: "Web app · no upload",
    installable: true,
    facts: [
      { label: "Privacy", value: "No upload, no account, no analytics" },
      { label: "Network", value: "Offline after the first visit" },
      { label: "Languages", value: "English, German" },
    ],
    name: "ExposureBuddy",
    searchTitle: "Long Exposure Photo Stacker",
    tagline: "Long exposures from a burst of phone photos",
    description:
      "Aligns a burst of phone photos on the static scene and stacks them into a long exposure with ghosting, motion blur, or light trails. Runs entirely in your browser, no upload and no account.",
    logo: "/logos/exposure.webp",
    previewImage: "/logos/exposure_preview.webp",
    previewImageWidth: 1568,
    previewImageHeight: 830,
    tags: [
      "Photography",
      "Long Exposure",
      "PWA",
      "Web Workers",
      "Next.js",
      "TypeScript",
      "Tools",
    ],
    github: `${GITHUB_URL}/ExposureBuddy`,
    liveUrl: "https://exposure.nobuddy.org",
    status: "ready",
  },
  {
    slug: "dicebuddy",
    color: { base: "#4fe0b0", onLight: "#047d5d" },
    shot: {
      src: "/images/dice-buddy/desktop-roll.webp",
      alt: "Dice roll with odds",
    },
    summary:
      "Rolls dice and shows the exact odds of every result, with luck and fairness stats.",
    runs: "browser",
    platform: "Web app · offline",
    installable: true,
    facts: [
      { label: "Privacy", value: "No account, nothing leaves the device" },
      { label: "Network", value: "Offline after the first visit" },
      { label: "Languages", value: "English, German + 5 more" },
    ],
    name: "DiceBuddy",
    searchTitle: "Dice Roller with Probabilities",
    tagline: "Roll dice and see the odds",
    description:
      "A dice roller that shows the exact chance of every result, with a probability calculator, session luck statistics, a test bench for loaded dice and provably fair shared rolls. Works offline, no account, everything stays on your device.",
    logo: "/logos/dice.svg",
    previewImage: "/logos/dice_preview.webp",
    previewImageWidth: 1200,
    previewImageHeight: 630,
    tags: [
      "Dice",
      "Probability",
      "Statistics",
      "Board Games",
      "PWA",
      "Next.js",
      "TypeScript",
    ],
    github: `${GITHUB_URL}/DiceBuddy`,
    liveUrl: "https://dice.nobuddy.org",
    status: "ready",
  },
  {
    slug: "thrashbuddy",
    color: { base: "#ff6b6b", onLight: "#c9393f" },
    shot: {
      src: "/images/thrash-buddy/dashboard.webp",
      alt: "Load test dashboard",
    },
    summary: "Load-tests your apps at scale with k6, Grafana and Prometheus.",
    runs: "selfhost",
    platform: "Kubernetes",
    facts: [
      { label: "Load engine", value: "k6 on several pods at once" },
      { label: "Metrics", value: "Prometheus and Grafana" },
      { label: "Cluster", value: "Local, or AWS EKS by script" },
    ],
    name: "ThrashBuddy",
    searchTitle: "k6 Load Testing on AWS EKS",
    tagline:
      "Push your web app or API to its limits",
    description:
      "Load-test your apps at scale using k6, Grafana, Prometheus, and AWS EKS. Fully cloud-native and containerized with Docker and Helm.",
    logo: "/logos/thrash.svg",
    previewImage: "/logos/thrash_preview.jpg",
    previewImageWidth: 1024,
    previewImageHeight: 1024,
    tags: ["DevOps", "Testing", "Cloud", "Kubernetes", "Groovy", "k6"],
    github: `${GITHUB_URL}/ThrashBuddy`,
    status: "ready",
  },
  {
    slug: "procrastinationbuddy",
    color: { base: "#c6e05a", onLight: "#657600" },
    logoOutline: true,
    shot: {
      src: "/images/procrastination-buddy/frontend-dark.webp",
      alt: "List of useless tasks",
    },
    summary:
      "Generates delightfully useless tasks, so you can avoid the real ones.",
    runs: "selfhost",
    platform: "Docker",
    facts: [
      { label: "AI", value: "A local Ollama model" },
      { label: "Privacy", value: "Runs fully on your machine" },
      { label: "Languages", value: "English, German, Spanish, French" },
    ],
    name: "ProcrastinationBuddy",
    searchTitle: "Useless Task Generator",
    tagline: "A tool to help you embrace procrastination",
    description:
      "Avoid productivity with delightfully useless tasks. Built using Streamlit, Ollama AI, and Docker. Perfect for professional procrastinators.",
    logo: "/logos/procrastination.svg",
    previewImage: "/logos/procrastination_preview.png",
    previewImageWidth: 640,
    previewImageHeight: 320,
    tags: ["Productivity", "Humor", "AI", "Docker", "Streamlit", "Python"],
    github: `${GITHUB_URL}/ProcrastinationBuddy`,
    status: "ready",
  },
  {
    slug: "gamegallerybuddy",
    color: { base: "#ff7fc4", onLight: "#b93f86" },
    shot: {
      src: "/images/gamegallery-buddy/wall-by-plays.webp",
      alt: "Wallpaper of board game covers",
    },
    summary: "Turns a BoardGameGeek collection into a wallpaper for your screen.",
    runs: "browser",
    platform: "Web app",
    facts: [
      { label: "Account", value: "None, just a BGG username" },
      { label: "Export", value: "PNG up to 4K, or a photo mosaic" },
      { label: "Data", value: "From BoardGameGeek" },
    ],
    name: "GameGalleryBuddy",
    searchTitle: "Board Game Wallpaper Maker",
    tagline: "Your board game collection as a wallpaper",
    description:
      "Tiles every cover of a BoardGameGeek collection into one wallpaper. Size tiles by plays or rating, sort the shelf into a rainbow, combine a group's collections, and download it as a PNG or a photo mosaic.",
    logo: "/logos/gamegallery.svg",
    previewImage: "/logos/gamegallery_preview.webp",
    previewImageWidth: 1200,
    previewImageHeight: 651,
    tags: [
      "Games",
      "BoardGameGeek",
      "Wallpapers",
      "Groovy",
      "Spring Boot",
      "GCP",
      "Tools",
    ],
    github: `${GITHUB_URL}/GameGalleryBuddy`,
    liveUrl: "https://gamegallery.nobuddy.org",
    status: "ready",
  },
  {
    slug: "ridemergebuddy",
    color: { base: "#c4ac9c", onLight: "#806a5c" },
    summary: "Merged several Strava activities into one new activity.",
    runs: "browser",
    platform: "Web app",
    facts: [
      { label: "Needed", value: "A Strava subscription" },
      { label: "Hosted", value: "No longer" },
    ],
    name: "RideMergeBuddy",
    searchTitle: "Merge Strava GPX Rides",
    tagline: "View and merge your Strava activities",
    description:
      "Merge GPX tracks from multiple cycling sessions. Ideal for Strava users, activity aggregators, and route cleanup enthusiasts.",
    logo: "/logos/ridemerge.svg",
    previewImage: "/logos/ridemerge_preview.webp",
    previewImageWidth: 929,
    previewImageHeight: 929,
    tags: ["Cycling", "GPX", "Strava", "Tracking", "Angular", "Tools"],
    github: `${GITHUB_URL}/RideMergeBuddy`,
    status: "discontinued",
  },
  {
    slug: "karmabuddy",
    color: { base: "#bac4ff", onLight: "#656da2" },
    logoOutline: true,
    summary: "Track karma points and compete with friends for the highest score.",
    runs: "device",
    platform: "Mobile",
    name: "KarmaBuddy",
    description:
      "Track your karma points with a fun and engaging app. Compete with friends and see who has the highest karma score.",
    logo: "/logos/karma.svg",
    previewImage: "",
    tags: [
      "Social",
      "Java",
      "AI",
      "Hugging Face",
      "Mobile",
      "Humor",
      "Gamification",
    ],
    github: `${GITHUB_URL}/KarmaBuddy`,
    status: "coming_soon",
  },
  {
    slug: "fairbuddy",
    color: { base: "#ffc933", onLight: "#8b6b0a" },
    logoOutline: true,
    summary: "Split costs with friends, effortlessly and fairly.",
    runs: "device",
    platform: "Mobile",
    name: "FairBuddy",
    description:
      "Effortlessly split costs with friends. A social-friendly app for fair finance, powered by DynamoDB and designed for group sharing.",
    logo: "/logos/fair.svg",
    previewImage: "/logos/fair.png",
    previewImageWidth: 522,
    previewImageHeight: 521,
    tags: [
      "Finance",
      "Social",
      "Sharing",
      "Groups",
      "Java",
      "Serverless",
      "Mobile",
    ],
    github: `${GITHUB_URL}/FairBuddy`,
    status: "coming_soon",
  },
];

// ---------------------------------------------------------------------------
// Catalog: the grouped, numbered view the home page and /tools both render.
// ---------------------------------------------------------------------------

export type CatalogGroupId = "browser" | "device" | "selfhost" | "offshelf";

export interface CatalogEntry {
  tool: Tool;
  // Two-digit display number, in catalog order. Derived, so it never has to
  // be maintained by hand; it shifts when a tool changes group.
  no: string;
  group: CatalogGroupId;
}

export interface CatalogGroup {
  id: CatalogGroupId;
  title: string;
  blurb: string;
  entries: CatalogEntry[];
}

const GROUPS: { id: CatalogGroupId; title: string }[] = [
  { id: "browser", title: "In your browser" },
  { id: "device", title: "On your device" },
  { id: "selfhost", title: "On your own infrastructure" },
  { id: "offshelf", title: "Not on the shelf" },
];

function groupOf(tool: Tool): CatalogGroupId {
  return tool.status === "ready" ? tool.runs : "offshelf";
}

function offShelfBlurb(group: Tool[]): string {
  const count = (status: Tool["status"]) =>
    group.filter((tool) => tool.status === status).length;
  const parts = [
    count("coming_soon") > 0 && `${count("coming_soon")} in development`,
    count("discontinued") > 0 && `${count("discontinued")} discontinued`,
  ].filter(Boolean);
  return `${parts.join(", ")}.`;
}

export function getCatalog(): CatalogGroup[] {
  let counter = 0;
  return GROUPS.map(({ id, title }) => {
    const members = tools.filter((tool) => groupOf(tool) === id);
    const blurb =
      id === "browser"
        ? "Just open and use them. Most can also be installed on your phone as an app."
        : id === "device"
          ? "Download it and run it locally."
          : id === "selfhost"
            ? "Clone the repo and run it with Docker or Kubernetes."
            : offShelfBlurb(members);
    return {
      id,
      title,
      blurb,
      entries: members.map((tool) => ({
        tool,
        no: String(++counter).padStart(2, "0"),
        group: id,
      })),
    };
  }).filter((group) => group.entries.length > 0);
}

export function getCatalogEntries(): CatalogEntry[] {
  return getCatalog().flatMap((group) => group.entries);
}

export function getCatalogEntry(slug: string): CatalogEntry | undefined {
  return getCatalogEntries().find((entry) => entry.tool.slug === slug);
}

export function statusLabel(tool: Tool): string {
  return tool.status === "coming_soon"
    ? "In development"
    : tool.status === "discontinued"
      ? "Discontinued"
      : "Ready";
}

export const accessLabels: Record<Access, string> = {
  invite: "Invite only",
  limited: "Limited accounts",
};

// The chip on a catalog card: where the tool runs, plus a warning when the
// hosted app is not open to everyone.
export function platformLabel(tool: Tool): string {
  return tool.access
    ? `${tool.platform} · ${accessLabels[tool.access].toLowerCase()}`
    : tool.platform;
}

// The one thing a visitor most likely wants to do with this tool.
export function primaryAction(tool: Tool): { label: string; href: string } {
  if (tool.action) return tool.action;
  if (tool.liveUrl) return { label: "Open app", href: tool.liveUrl };
  return { label: "View on GitHub", href: tool.github };
}
