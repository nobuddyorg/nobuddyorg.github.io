import ToolClientPage, {
  type ToolStep,
  type ToolHighlight,
} from "../../components/ToolClientPage";
import { ToolScreenshot } from "../../components/ToolScreenshots";
import { TechStackItem } from "../../components/ToolTechStack";

const screenshots: ToolScreenshot[] = [
  {
    src: "trail.webp",
    alt: "A Trail at a Glance",
    text: "Pick a trail and see its caches on the map in walking order, with the number of caches, the walk's length and time, caches per hour, the nearest parking and a warning for caches with recent DNFs or maintenance requests. Export it as GPX for another navigation app.",
  },
  {
    src: "trails.webp",
    alt: "Your Pocket Query, Ranked",
    text: "Import a Pocket Query .zip or .gpx, or share it to the app from your phone. PowerTrailBuddy links caches that are close to each other, splits long chains into walks of the length you choose and ranks them by caches per hour. Set your own limits for difficulty, terrain, gaps and trail size, or pick a preset.",
  },
  {
    src: "walk.webp",
    alt: "Walk It Cache by Cache",
    text: "Start a guided walk from either end or any cache: the next cache with distance, a compass arrow and a \"you're close\" alert. Mark found, not found or skip, and export field notes to log the whole walk at once. Progress is kept if you close the app, and with walking routes on, distances follow real footpaths.",
  },
];

const techStack: TechStackItem[] = [
  { name: "Next.js", url: "https://nextjs.org/" },
  { name: "React", url: "https://react.dev/" },
  { name: "TypeScript", url: "https://www.typescriptlang.org/" },
  { name: "Tailwind CSS", url: "https://tailwindcss.com/" },
  { name: "Leaflet", url: "https://leafletjs.com/" },
  { name: "OpenStreetMap", url: "https://www.openstreetmap.org/" },
  { name: "PWA", url: "https://web.dev/progressive-web-apps/" },
  { name: "Vitest", url: "https://vitest.dev/" },
  { name: "Playwright", url: "https://playwright.dev/" },
  { name: "Stryker", url: "https://stryker-mutator.io/" },
  { name: "GitHub Pages", url: "https://pages.github.com/" },
];

const needs: string[] = [
  "A Geocaching.com Premium membership: Pocket Queries are a Premium feature",
  "A phone with a current browser",
  "A Pocket Query as .zip or .gpx",
  "Location access for the guided walk",
];

const steps: ToolStep[] = [
  {
    title: "Create a Pocket Query",
    text: "On geocaching.com, create a Pocket Query of up to 1,000 caches you haven't found and let it compress the files into a .zip.",
  },
  {
    title: "Import it",
    text: "Open the app, choose \"Import Pocket Query\" and pick the .zip. There is no need to unzip it. No Pocket Query yet? \"Try with sample data\" loads an invented one.",
  },
  {
    title: "Pick a trail",
    text: "Trails are listed best first. Open one to see it on the map with its caches in walking order.",
  },
  {
    title: "Walk it",
    text: "Allow location access, start at the nearest end and mark each cache Found, Not found or Skip.",
  },
];

const highlights: ToolHighlight[] = [
  {
    title: "Several queries, kept current",
    text: "Several Pocket Queries for a larger area are merged, and a newer run of the same query replaces its caches.",
  },
  {
    title: "Round trips only",
    text: "Tick \"Round trips only\" and every walk ends near where it starts, which makes parking easy.",
  },
  {
    title: "Sort, filter, search",
    text: "Sort by best rate, most caches, nearest or shortest. Filter by distance and time, or find a cache by code or name.",
  },
  {
    title: "Cache details and links",
    text: "Latest logs, the hint (hidden until you ask), and links to the cache page and to your navigation app.",
  },
  {
    title: "Trails split at barriers",
    text: "With walking routes on, a trail splits where no footpath links two caches, such as across a motorway or a river.",
  },
  {
    title: "Other GPX sources",
    text: "GPX files exported from GSAK, Locus Map, c:geo or Cachly import too.",
  },
];

const notes: string[] = [
  "Walking routes are opt-in. When they are on, the coordinates of caches in candidate trails are sent to routing.openstreetmap.de. The map itself comes from OpenStreetMap.",
  "Offline, only the map areas you looked at while online are shown.",
  "Sharing a file to the app works on Android after installing it. iOS does not let web apps receive shared files; use Import there.",
];

export default function PowerTrailBuddyClient({
  title,
  githubUrl,
  liveUrl,
}: {
  title: string;
  githubUrl: string;
  liveUrl?: string;
}) {
  return (
    <ToolClientPage
      title={title}
      githubUrl={githubUrl}
      liveUrl={liveUrl}
      githubLabel="PowerTrailBuddy GitHub"
      githubText="View the repository on GitHub"
      imageDir="/images/powertrail-buddy"
      screenshots={screenshots}
      media="image"
      techStack={techStack}
      needs={needs}
      steps={steps}
      highlights={highlights}
      notes={notes}
      description={
        <p><strong>PowerTrailBuddy</strong> finds the geocache power trails hiding in your own Geocaching.com Pocket Query and guides you through one on foot. It only reads files you downloaded yourself: no login, no server, no tracking. Install it on your phone, and it works offline with the map tiles you have viewed. Available in German and English. Not affiliated with Groundspeak / Geocaching HQ.</p>
      }
    />
  );
}
