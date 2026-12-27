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
    src: "trip.webp",
    alt: "A trip of five days",
    text: "Plan several days in a row, each with its stops, its hotel and its own colour on the map. Close to the date, every day shows its weather, and a warning comes with a better time to leave. (The rides, hotels, photos and the weather in these pictures are made up.)",
  },
  {
    src: "day.webp",
    alt: "One day of the trip",
    text: "Open a day to see when you are where and what the weather does there at that hour. Move the start, reorder the stops, or look for petrol, cafés and passes on the way.",
  },
  {
    src: "on-the-road.webp",
    alt: "On the road and back home",
    text: "On the phone, Today has your next stop, one tap to your navigation app and the short way to the hotel, without a network too. Back home, the same trip opens on its look back.",
  },
  {
    src: "look-back.webp",
    alt: "Look back on a trip",
    text: "Photos, figures and records of what you rode, day by day. Play it all again on the map, or take it along as a picture, video, photo book, web page or ZIP file, made on your own device.",
  },
  {
    src: "collection.webp",
    alt: "Collections",
    text: "Group the tours of a holiday or a theme with the plans you still want to ride, pick the best photos, and see them together on the map with their sums.",
  },
  {
    src: "plan.webp",
    alt: "Plan a motorbike route",
    text: "Search for places, click the map or drag the route to where it should lead. Set how many kilometres of motorway you accept to get out of the city, and ask for curvier roads or a round trip. Save the plan, or take it along as a GPX file.",
  },
  {
    src: "detail.webp",
    alt: "Your tours and their photos",
    text: "Upload GPX files and see every ride on one map. Each tour keeps its date, distance, moving time, climb and photos; search and filter to find it again.",
  },
];

const techStack: TechStackItem[] = [
  { name: "Azure Functions", url: "https://azure.microsoft.com/en-us/products/functions" },
  { name: "Cosmos DB", url: "https://azure.microsoft.com/en-us/products/cosmos-db" },
  { name: "Azure Blob Storage", url: "https://azure.microsoft.com/en-us/products/storage/blobs" },
  { name: "Leaflet", url: "https://leafletjs.com/" },
  { name: "Valhalla", url: "https://valhalla.github.io/valhalla/" },
  { name: "Nominatim", url: "https://nominatim.org/" },
  { name: "Open-Meteo", url: "https://open-meteo.com/" },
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
      <>Open <a href="https://bike.nobuddy.org" target="_blank" rel="noopener noreferrer">BikeBuddy</a> and click &quot;Sign In&quot;. You can pick the language first.</>
    ),
  },
  {
    title: "Upload a tour",
    text: "Click \"+\", then \"Upload GPX\", and drop or choose one or many .gpx files.",
  },
  {
    title: "Open the tour",
    text: "Click it in the list to see its route, its figures and its photos.",
  },
  {
    title: "Attach photos",
    text: "Drop or choose JPEG or PNG photos. Those with a position can appear on the map where you took them.",
  },
  {
    title: "Plan the next one",
    text: "Click \"+\" and choose \"Plan a route\" for one day or \"New trip\" for several. After the ride, upload your track: a trip offers it to the day it fits.",
  },
];

const highlights: ToolHighlight[] = [
  {
    title: "Weather that moves the plan",
    text: "A trip shows its forecast from 15 days before, at the hour you are there. BikeBuddy offers a drier start, a drier date or another order of the days, and plays the rain of a day on the map up to about a week ahead.",
  },
  {
    title: "A first draft to start from",
    text: "Name start, destination and the hours you want to ride a day, and get a route split into days. Or begin with GPX files, saved plans, or the answer of any AI you like.",
  },
  {
    title: "Works without a network",
    text: "Open a trip once in the week before, and its days, hotels, routes and last forecast are on your phone. What you change on the way is saved when you are back online.",
  },
  {
    title: "Knows how far the tank lasts",
    text: "Enter your range, and each day says where it ends and finds a petrol station before that spot.",
  },
  {
    title: "Share it, not your home",
    text: "Turn a tour, a collection or a trip into a picture for a story or a post. \"Hide home\" is on to begin with and leaves out the lines around where your rides start and end.",
  },
  {
    title: "Your data, your call",
    text: "Export everything, or delete your account with everything in it. Seven languages, light and dark.",
  },
];

const notes: ReactNode[] = [
  <>The hosted app is open to everyone, but accounts and storage space are limited. If all accounts are taken or you need more space, you can <a href="https://github.com/nobuddyorg/BikeBuddy/blob/main/docs/how-to/host-your-own.md" target="_blank" rel="noopener noreferrer">host your own copy</a>: the code is free to use and change (MIT License).</>,
  "Each rider can keep up to 1,000 tours, 100 plans and 100 collections and trips. Very long tracks are thinned out before they are stored.",
  "Routes come from FOSSGIS's public Valhalla server and places from OpenStreetMap's Nominatim. They receive your stops and searches, but not who you are.",
  "The forecast comes from Open-Meteo and the rain pictures from the Deutscher Wetterdienst (its radar covers Germany and what is around it). Your browser asks them directly: they see your IP address and roughly where the trip goes, but no name or account.",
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
        <p><strong>BikeBuddy</strong> turns your GPX tours, cycling or motorcycling, into a map of every road you&apos;ve ever ridden. Upload a track, attach photos from along the way, and watch your personal riding history build up on the map. Then plan the next motorbike route or a trip of several days, with hotels and weather, and take it along on your phone.</p>
      }
    />
  );
}
