import type { ReactNode } from "react";
import ToolClientPage, {
  type ToolStep,
  type ToolHighlight,
} from "../../components/ToolClientPage";
import { ToolScreenshot } from "../../components/ToolScreenshots";
import { TechStackItem } from "../../components/ToolTechStack";

const imageDir = "/images/bike-buddy";

const screenshots: ToolScreenshot[] = [
  {
    src: "map.webp",
    alt: "Map Overview",
    text: "See every tour you've ever ridden drawn as routes on a single map. Filter to what's currently in view, toggle photo pins, and jump straight into any tour from the sidebar.",
  },
  {
    src: "plan.webp",
    alt: "Plan a Motorbike Route",
    text: "Search for places or click the map, set how many kilometres of motorway you accept to get out of the city, and ask for curvier roads or a round trip. Save the plan, change it later, or take it along as a GPX file.",
  },
  {
    src: "upload.webp",
    alt: "Upload a GPX Tour",
    text: "Drag and drop a .gpx file straight from your bike computer or phone, give it a name and optional description, and BikeBuddy takes care of the rest, parsing the track and adding it to your map in seconds.",
  },
  {
    src: "detail.webp",
    alt: "Tour Details & Photos",
    text: "Every tour keeps its date, distance, and a gallery of photos you attach along the way. Drop in JPEG or PNG images to pin memories to the ride, fine-tune the route line's color, width, and opacity, or edit and delete tours as your archive grows.",
  },
];

const techStack: TechStackItem[] = [
  { name: "Azure Functions", url: "https://azure.microsoft.com/en-us/products/functions" },
  { name: "Cosmos DB", url: "https://azure.microsoft.com/en-us/products/cosmos-db" },
  { name: "Azure Blob Storage", url: "https://azure.microsoft.com/en-us/products/storage/blobs" },
  { name: "Leaflet", url: "https://leafletjs.com/" },
  { name: "Valhalla", url: "https://valhalla.github.io/valhalla/" },
  { name: "Nominatim", url: "https://nominatim.org/" },
  { name: "TypeScript", url: "https://www.typescriptlang.org/" },
  { name: "OpenTofu", url: "https://opentofu.org/" },
  { name: "Docker", url: "https://www.docker.com/" },
  { name: "GitHub Pages", url: "https://pages.github.com/" },
];

const needs: string[] = [
  "A web browser",
  "A Microsoft sign-in, and a free account: the hosted app has a limited number of them",
  "For ridden tours: one or more .gpx files, each at most 10 MB",
  "Optional: JPEG or PNG photos from the ride",
];

const steps: ToolStep[] = [
  {
    title: "Sign in",
    text: (
      <>Open <a href="https://nobuddy.org/BikeBuddy" target="_blank" rel="noopener noreferrer">BikeBuddy</a> and click &quot;Sign In&quot;. You can pick the language first.</>
    ),
  },
  {
    title: "Upload a tour",
    text: "Click \"Upload GPX\", enter a name, drop or choose a .gpx file and click Upload.",
  },
  {
    title: "Open the tour",
    text: "Click the tour in the sidebar to focus its route and open the detail panel.",
  },
  {
    title: "Attach photos",
    text: "Drop or choose JPEG or PNG photos in the detail panel.",
  },
  {
    title: "Plan the next one",
    text: "Click \"Plan a route\", add your stops by search or on the map, and save the plan. After the ride, open it and upload the track.",
  },
];

const highlights: ToolHighlight[] = [
  {
    title: "Planned and ridden, side by side",
    text: "Saved plans have their own tab next to your tours. Once ridden, a plan turns into a tour, with your recorded track or the planned route.",
  },
  {
    title: "Upload a whole ride history",
    text: "Drop several .gpx files at once. Each becomes its own tour with its own progress, and one failure does not stop the rest.",
  },
  {
    title: "Search and sort",
    text: "The sidebar search finds tours by name and description. Sort by date, name or length.",
  },
  {
    title: "Photo pins where you took them",
    text: "With \"Photo pins\" on, geotagged photos appear on the map where they were taken. Photos from the same spot fan out so each can be clicked.",
  },
  {
    title: "Your data, your call",
    text: "From your avatar you can set a display name, switch language, export your data, or delete your account with everything in it.",
  },
  {
    title: "Gaps are not riding",
    text: "Distance, moving time and climb add up within each track segment, never across the gap between two.",
  },
];

const notes: ReactNode[] = [
  <>The hosted app is open to everyone, but accounts and storage space are limited. If all accounts are taken or you need more space, you can <a href="https://github.com/nobuddyorg/BikeBuddy/blob/main/docs/how-to/host-your-own.md" target="_blank" rel="noopener noreferrer">host your own copy</a>: the code is free to use and change (MIT License).</>,
  "Each rider can keep up to 1,000 tours and 100 plans. Very long tracks are thinned out before they are stored.",
  "Routes come from FOSSGIS's public Valhalla server and places from OpenStreetMap's Nominatim. They receive your stops and searches, but not who you are.",
  "Map tiles come from OpenStreetMap, which sees the areas you look at. A photo's position is read from the photo file itself.",
];

export default function BikeBuddyClient({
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
      githubLabel="BikeBuddy GitHub"
      githubText="View the repository on GitHub"
      imageDir={imageDir}
      screenshots={screenshots}
      media="image"
      techStack={techStack}
      needs={needs}
      steps={steps}
      highlights={highlights}
      notes={notes}
      description={
        <p><strong>BikeBuddy</strong> turns your GPX tours, cycling or motorcycling, into a map of every road you&apos;ve ever ridden. Upload a track, attach photos from along the way, and watch your personal riding history build up on the map. Then plan the next motorbike route right there.</p>
      }
    />
  );
}
