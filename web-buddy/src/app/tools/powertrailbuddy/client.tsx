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
    text: "Pick a trail and see its caches on the map in walking order, with the walk's length and time, caches per hour, when you are back, the nearest parking and a warning for caches with recent DNFs or maintenance requests. Export it as GPX for another navigation app.",
  },
  {
    src: "trails.webp",
    alt: "Trails That Fit Your Time",
    text: "PowerTrailBuddy links caches that are close to each other and ranks the trails by caches per hour. Say you have an hour and a half, and long chains are cut into walks that fit, the way back included.",
  },
  {
    src: "daylight.webp",
    alt: "Back Before Dark",
    text: "Each trail says when you are back if you start now, when the sun sets there and by when to start to stay in daylight. Walks that would end after sunset are marked in the list. It is all worked out on your device.",
  },
  {
    src: "close-by.webp",
    alt: "Caches Close By",
    text: "A trail also lists caches within reach that your settings leave out, each with the detour it costs. Add one and the walk takes it along. A cache on no trail tells you why.",
  },
  {
    src: "routes.webp",
    alt: "Real Footpaths, If You Want",
    text: "Turn on walking routes and distances follow real footpaths. Trails split where a motorway or a river lies between two caches. Off by default, because it sends the caches' coordinates to a routing server.",
  },
  {
    src: "walk.webp",
    alt: "Walk It Cache by Cache",
    text: "Start from either end or any cache: the next cache with distance, a compass arrow and a \"you're close\" alert. Mark it found, not found or skip, or tap another cache on the map to go there first.",
  },
  {
    src: "finish.webp",
    alt: "From Progress to Field Notes",
    text: "On the way you see how long the rest takes and when you are back. At the end, fetch the caches you skipped, find the way back to the parking and export field notes to log the whole walk at once.",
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
    text: "Sort by best rate, most caches, nearest or shortest. Filter to short walks or trails near you, or find a cache by code or name.",
  },
  {
    title: "Cache details and links",
    text: "Latest logs, the hint (hidden until you ask), and links to the cache page, your navigation app and walking directions. Mark a cache as found or ignore it, and it leaves every trail.",
  },
  {
    title: "Your own limits",
    text: "Set the highest difficulty and terrain, the largest gap, the trail size, the longest walk and which cache types count, or pick a preset.",
  },
  {
    title: "Other GPX sources",
    text: "GPX files exported from GSAK, Locus Map, c:geo or Cachly import too.",
  },
];

const notes: string[] = [
  "Walking routes are opt-in. When they are on, the coordinates of caches in candidate trails are sent to routing.openstreetmap.de. The map itself comes from OpenStreetMap.",
  "The caches in the screenshots are invented and placed along real footpaths near Munich.",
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
