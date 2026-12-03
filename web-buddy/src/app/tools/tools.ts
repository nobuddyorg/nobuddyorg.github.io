import { GITHUB_URL } from "../constants";

export interface Tool {
  slug: string;
  name: string;
  tagline?: string;
  description: string;
  logo: string;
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
}

// True for any tool with a real /tools/{slug} page that should be tested,
// indexed, and linked to internally — "ready" (actively shipped) and
// "discontinued" (kept visible, no longer maintained) both qualify;
// "coming_soon" tools have no page yet and only link out to GitHub.
export function hasOwnPage(tool: Tool): boolean {
  return tool.status === "ready" || tool.status === "discontinued";
}

export const tools: Tool[] = [
  {
    slug: "collectionbuddy",
    name: "CollectionBuddy",
    tagline: "A tool to organize and track your collected items",
    description:
      "A web-app catalog for your collected items. Organize and track stamps, coins, or any collectibles with an elegant interface.",
    logo: "/logos/collection.svg",
    previewImage: "",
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
    liveUrl: "https://nobuddy.org/CollectionBuddy",
    status: "ready",
  },
  {
    slug: "pixelbuddy",
    name: "PixelBuddy",
    tagline: "A calm, retro pixel-art home screen",
    description:
      "An Android launcher that turns your home screen into a calm, retro pixel-art game screen: a pixel clock, your battery as an HP bar, a dithered sky and every app icon redrawn in pixels or neon lines. No ads, no tracking, no accounts.",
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
    name: "PowerTrailBuddy",
    tagline: "Find and walk power trails",
    description:
      "Finds the geocache power trails hiding in your own Pocket Query, ranks them by caches per hour and guides you through one on foot. Installable, works offline, and your data never leaves the device.",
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
    liveUrl: "https://nobuddy.org/PowerTrailBuddy",
    status: "ready",
  },
  {
    slug: "peekbuddy",
    name: "PeekBuddy",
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
    slug: "bikebuddy",
    name: "BikeBuddy",
    tagline: "Your ride, your routes, your memories",
    description:
      "Upload GPX tours, visualize them on a map, and attach photos. Powered by Azure Functions and Cosmos DB.",
    logo: "/logos/bike.svg",
    previewImage: "/logos/bike_preview.webp",
    previewImageWidth: 1280,
    previewImageHeight: 800,
    tags: ["Cycling", "GPX", "Heatmaps", "Azure", "Serverless"],
    github: `${GITHUB_URL}/BikeBuddy`,
    liveUrl: "https://nobuddy.org/BikeBuddy",
    status: "ready",
  },
  {
    slug: "exposurebuddy",
    name: "ExposureBuddy",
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
    liveUrl: "https://nobuddy.org/ExposureBuddy",
    status: "ready",
  },
  {
    slug: "thrashbuddy",
    name: "ThrashBuddy",
    tagline:
      "A tool to push your web api/app to it's limits with load and performance testing",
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
    name: "ProcrastinationBuddy",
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
    name: "GameGalleryBuddy",
    tagline: "A spring boot app for managing game galleries",
    description:
      "Generates a wallpaper using all board games from a BoardGameGeek user's collection. Customizable layout with many options.",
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
    liveUrl: "https://gamegallerybuddy.nobuddy.org",
    status: "ready",
  },
  {
    slug: "ridemergebuddy",
    name: "RideMergeBuddy",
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
