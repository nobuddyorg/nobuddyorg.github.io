import Image from "next/image";
import ToolClientPage, {
  type ToolStep,
  type ToolHighlight,
} from "../../components/ToolClientPage";
import { ToolScreenshot } from "../../components/ToolScreenshots";
import { TechStackItem } from "../../components/ToolTechStack";

const imageDir = "/images/gamegallery-buddy";

const screenshots: ToolScreenshot[] = [
  {
    src: "start-page.webp",
    alt: "Collection Form",
    text: "Enter a BoardGameGeek username and dial in cover size, overflow, and repeat passes. Toggle name overlays, BGG links, shuffle order, and whether to include previously owned games. Every option doubles as a /collection query parameter, so a specific look can be bookmarked or shared directly.",
  },
  {
    src: "sample-wallpaper.webp",
    alt: "Generated Wallpaper",
    text: "Every game in the collection tiled edge-to-edge into a single wallpaper. Hover the top-right corner on this page to reveal a settings icon and tweak the same options in place, or head back to the start page for a different username.",
  },
];

const techStack: TechStackItem[] = [
  { name: "BoardGameGeek", url: "https://boardgamegeek.com/" },
  { name: "Groovy", url: "https://groovy-lang.org/" },
  { name: "Spring Boot", url: "https://spring.io/projects/spring-boot" },
  { name: "Gradle", url: "https://gradle.org/" },
];

const needs: string[] = [
  "A web browser",
  "A BoardGameGeek username whose collection is public",
  "No account and no sign-up",
];

const steps: ToolStep[] = [
  {
    title: "Open the site",
    text: (
      <>Open <a href="https://gamegallerybuddy.nobuddy.org" target="_blank" rel="noopener noreferrer">GameGalleryBuddy</a>.</>
    ),
  },
  {
    title: "Enter a username",
    text: "Type your BoardGameGeek username and adjust the options if you like.",
  },
  {
    title: "Generate",
    text: "Click \"Generate Wallpaper\".",
  },
  {
    title: "Keep or tweak",
    text: "Bookmark the result, or open the settings panel, change the options and hit Apply.",
  },
];

const highlights: ToolHighlight[] = [
  {
    title: "Sensible defaults",
    text: "Unchanged, covers are 150 pixels wide, names are off, BoardGameGeek links are on and the order is not shuffled.",
  },
  {
    title: "Owned games first",
    text: "Owned games are always shown. Games marked as previously owned are added only if you turn that option on.",
  },
  {
    title: "Repeat to fill a screen",
    text: "The repeat option runs through the list of covers again to make the wallpaper longer.",
  },
  {
    title: "Run your own copy",
    text: "Self-hosting needs Java 21 and a BoardGameGeek API token. The hosted site is the easier way.",
  },
];

const notes: string[] = [
  "Anyone can use the hosted site without signing up. Only the BoardGameGeek username is needed.",
  "Game data and cover pictures come from BoardGameGeek.",
];

export default function GameGalleryBuddyClient({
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
      githubLabel="game gallery github"
      githubText="View the code on GitHub or run it locally"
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
          <p>
            <strong>GameGalleryBuddy</strong> turns your board game
            collection into a wallpaper. Just enter your BoardGameGeek
            username and customize the layout: choose cover size, show or
            hide names, shuffle the order, and more.
          </p>
          <p>
            Requires a tiny bit of dev experience to run locally, but
            everything is explained in the README file.
          </p>
          <Image
            src={`${imageDir}/powered-by-bgg.webp`}
            alt="Powered by BGG"
            width={140}
            height={41}
            className="h-auto"
          />
        </>
      }
    />
  );
}
