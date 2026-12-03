import ToolClientPage, {
  type ToolStep,
  type ToolHighlight,
} from "../../components/ToolClientPage";
import { ToolScreenshot } from "../../components/ToolScreenshots";
import { TechStackItem } from "../../components/ToolTechStack";

const imageDir = "/images/collection-buddy";

const screenshots: ToolScreenshot[] = [
  {
    src: "login.webp",
    alt: "Secure Authentication",
    text: "Get started with secure authentication powered by Supabase and Google OAuth. Sign up or log in with ease to access your personal collection catalog. Your data is protected and always available when you need it. No need to share any details, just use your existing Google Account",
  },
  {
    src: "collection.webp",
    alt: "Collection Overview",
    text: "View your entire collection at a glance with beautiful card layouts showing title, description, location, and images. Use the search box to instantly filter by any of that, even location and tags, so you can find one item in a collection of hundreds.",
  },
  {
    src: "map.webp",
    alt: "Location Mapping",
    text: "Track where your items are located or where you found them with integrated mapping features. Perfect for collectors who want to remember acquisition locations. Especially useful for remembering: 'Hm, I found this at the flea market in 2020.' when you come to the same spot again.",
  },
];

const techStack: TechStackItem[] = [
  { name: "Next.js", url: "https://nextjs.org/" },
  { name: "React", url: "https://reactjs.org/" },
  { name: "TypeScript", url: "https://www.typescriptlang.org/" },
  { name: "Tailwind CSS", url: "https://tailwindcss.com/" },
  { name: "Framer Motion", url: "https://www.framer.com/motion/" },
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
  { name: "Open Street Map", url: "https://www.openstreetmap.org/" },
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
      <>The hosted app only lets in accounts that have been given access. With one, open <a href="https://nobuddy.org/CollectionBuddy" target="_blank" rel="noopener noreferrer">CollectionBuddy</a> and sign in with Google.</>
    ),
  },
  {
    title: "Create a category",
    text: "Type a name such as \"Coins\" into the category picker and click +.",
  },
  {
    title: "Add an item",
    text: "Click + above the item grid. Only the title is required; description, place and tags are optional.",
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
    title: "Background removal",
    text: "Tick \"Remove backgrounds\" and each photo is offered without its background before upload. It is processed in your browser.",
  },
  {
    title: "Do I already have this?",
    text: "Tick \"Look up by photo\", then take or choose a photo to find entries that look like it, in your own and in shared collections.",
  },
  {
    title: "Photo editing",
    text: "Crop, rotate, straighten and adjust brightness, contrast and saturation of a stored photo, with undo.",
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
    title: "Passkey sign-in",
    text: "After the first Google sign-in, save a passkey and sign in with fingerprint, face or screen lock.",
  },
];

const notes: string[] = [
  "The hosted app is invite-only. A Google account alone is not enough: the account has to be given access first. Without an invitation you can run your own copy from the code on GitHub.",
  "Every account starts with Google; there is no e-mail and password sign-in.",
  "Storage is limited per account and for all accounts together. When the shared limit is reached, uploads are refused.",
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
          <p>Built with modern web technologies like Next.js, React, and Supabase, it offers a seamless experience for adding, viewing, and managing your collection items. The responsive design works perfectly on desktop and mobile devices and can even be installed as a PWA app on your phone.</p>
        </>
      }
    />
  );
}
