import ToolClientPage, {
  type ToolStep,
  type ToolHighlight,
} from "../../components/ToolClientPage";
import { ToolScreenshot } from "../../components/ToolScreenshots";
import { TechStackItem } from "../../components/ToolTechStack";

const imageDir = "/images/collection-buddy";

const screenshots: ToolScreenshot[] = [
  {
    src: "collection.webp",
    alt: "Collection Overview",
    text: "Every entry leads with its photos, next to a title, a description, a place and tags. The search box looks through all of that text at once, and a tag on a card lists everything that carries it.",
  },
  {
    src: "lookup.webp",
    alt: "Do I already have this?",
    text: "At a flea market, take a photo and see which of your entries look like it, in your own and in shared collections. The photo stays on your device: only a numeric fingerprint of it is compared.",
  },
  {
    src: "suggestions.webp",
    alt: "AI suggestions from a photo",
    text: "One press offers a title, a place, tags and the text on the item, each yours to take or leave. Off until you turn it on, and the photo only goes to an AI model at Cloudflare when you press the button. The answer in the picture is an example.",
  },
  {
    src: "background-removal.webp",
    alt: "Background removal",
    text: "See each photo with and without its background before it uploads, and keep the one you like. The model runs entirely in your browser.",
  },
  {
    src: "photo-editing.webp",
    alt: "Photo editing",
    text: "Crop, rotate, straighten and adjust a stored photo, one edit after another, with undo. Nothing is stored until you save.",
  },
  {
    src: "map.webp",
    alt: "Location Mapping",
    text: "Give an entry a place and see the whole collection on a map. Press a pin to list what is from there.",
  },
  {
    src: "login.webp",
    alt: "Secure Authentication",
    text: "Sign in with the Google account you already have. After that, save a passkey and get in with your fingerprint, face or screen lock.",
  },
];

const techStack: TechStackItem[] = [
  { name: "Next.js", url: "https://nextjs.org/" },
  { name: "React", url: "https://reactjs.org/" },
  { name: "TypeScript", url: "https://www.typescriptlang.org/" },
  { name: "Tailwind CSS", url: "https://tailwindcss.com/" },
  { name: "Supabase", url: "https://supabase.com/" },
  { name: "PostgreSQL", url: "https://www.postgresql.org/" },
  { name: "Authentication", url: "https://supabase.com/docs/guides/auth" },
  { name: "Storage", url: "https://supabase.com/docs/guides/storage" },
  {
    name: "Static Site",
    url: "https://nextjs.org/docs/advanced-features/static-html-export",
  },
  { name: "GitHub Pages", url: "https://pages.github.com/" },
  { name: "Collections", url: "https://en.wikipedia.org/wiki/Collecting" },
  { name: "PWA", url: "https://web.dev/progressive-web-apps/" },
  { name: "Leaflet", url: "https://leafletjs.com/" },
  { name: "Open Street Map", url: "https://www.openstreetmap.org/" },
  { name: "ONNX Runtime Web", url: "https://onnxruntime.ai/" },
  { name: "Workers AI", url: "https://developers.cloudflare.com/workers-ai/" },
];

const needs: string[] = [
  "A web browser, on a phone or a desktop",
  "A Google account that has been given access: the hosted app is invite-only",
  "Optional: photos of your items, or a phone camera",
];

const steps: ToolStep[] = [
  {
    title: "Sign in with an invited account",
    text: (
      <>The hosted app only lets in accounts that have been given access. With one, open <a href="https://collection.nobuddy.org" target="_blank" rel="noopener noreferrer">CollectionBuddy</a> and sign in with Google.</>
    ),
  },
  {
    title: "Create a category",
    text: "Type a name such as \"Coins\" into the category picker and click +.",
  },
  {
    title: "Add an item",
    text: "Click \"New entry\" above the grid. Only the title is required; description, place and tags are optional.",
  },
  {
    title: "Add photos",
    text: "Click + at the bottom of the card to pick pictures, or \"Take photo\" on a phone or tablet.",
  },
  {
    title: "Find it again",
    text: "Type three or more characters into the search box, or click the map icon.",
  },
];

const highlights: ToolHighlight[] = [
  {
    title: "Both sides of a coin",
    text: "An entry holds any number of photos. Two of them share the card side by side, and each device can choose square, portrait or uncropped.",
  },
  {
    title: "Share a category",
    text: "Give another account access by e-mail: read-only by default, optionally with editing rights and an expiry date. There is no public link.",
  },
  {
    title: "Import and export",
    text: "Export a category you own as a .zip with every item's data and photos. Import makes a new category from it.",
  },
  {
    title: "Tags as you type",
    text: "The tags a collection already has are offered while you type, the most used first, so the spelling stays the same.",
  },
  {
    title: "Undo a delete",
    text: "Deleted the wrong item, photo or category? Undo is in the confirmation, or press Ctrl+Z.",
  },
  {
    title: "Your look",
    text: "German or English, light, dark or as your system, and a theme, black or white background behind cut-outs.",
  },
];

const notes: string[] = [
  "The hosted app is invite-only. A Google account alone is not enough: the account has to be given access first. Without an invitation you can run your own copy from the code on GitHub.",
  "Every account starts with Google; there is no e-mail and password sign-in.",
  "Each account has room for 512 MiB or 10,000 photos, and the account menu shows how much is used. There is also a limit for all accounts together; when either is reached, uploads are refused.",
  "Background removal, photo lookup and AI suggestions are optional and off by default. The first two download a model once, about 90 MB and 24 MB.",
  "AI suggestions are limited to 150 photos a day per account, and can be wrong: check years and names.",
  "The items in the screenshots are public-domain photographs (CC0) from The Met's Open Access collection.",
  "\"Delete account\" has no undo and removes every collection, photo and share, so export first.",
];

export default function CollectionBuddyClient({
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
      githubLabel="collection github"
      githubText="View the repository on GitHub and start organizing your collection"
      imageDir={imageDir}
      screenshots={screenshots}
      media="image"
      techStack={techStack}
      needs={needs}
      steps={steps}
      highlights={highlights}
      notes={notes}
      description={
        <>
          <p><strong>CollectionBuddy</strong> is your elegant solution for cataloging personal collections. Whether you&apos;re organizing stamps, coins, trading cards, or any other collectibles, CollectionBuddy provides a beautiful and intuitive interface to keep track of your treasures.</p>
          <p>Built with modern web technologies like Next.js, React, and Supabase, it adds what a collector actually needs: a photo finds the items you have that look like it, backgrounds come off in the browser, and an optional AI suggests title and tags. The responsive design works perfectly on desktop and mobile devices and can even be installed as a PWA app on your phone.</p>
        </>
      }
    />
  );
}
