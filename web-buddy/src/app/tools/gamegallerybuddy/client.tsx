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
    src: "wall-by-plays.webp",
    alt: "Your Shelf by Love",
    text: "Every game in the collection tiled edge to edge into one wallpaper. With tile size set to plays, the games you play most take up 2×2 or 3×3 tiles. Tiles can also be sized by your own rating, the BoardGameGeek rating or the game's weight. Big tiles and high-DPI screens get the full-size cover, small ones the thumbnail.",
  },
  {
    src: "start-page.webp",
    alt: "One Form, Every Option",
    text: "Enter a BoardGameGeek username, or several separated by commas for a group wall, and pick the cover size, overflow, repeat passes, order and tile size. Order can be the collection's own, shuffled, a rainbow by cover colour, by name, plays, your rating, BGG rating or weight. Every option doubles as a /collection query parameter, so a look can be bookmarked or shared.",
  },
  {
    src: "settings-panel.webp",
    alt: "Tweak, Download, Make a Mosaic",
    text: "Hover the top-right corner of a wallpaper for the settings panel: change any option and hit Apply. The same panel downloads the wall as a PNG at this screen's size, Full HD, QHD, 4K, ultrawide, a phone or tablet, or a custom size, and rebuilds any picture of yours as a photo mosaic out of your own covers. That picture never leaves your browser.",
  },
];

const techStack: TechStackItem[] = [
  { name: "BoardGameGeek", url: "https://boardgamegeek.com/" },
  { name: "Groovy", url: "https://groovy-lang.org/" },
  { name: "Spring Boot", url: "https://spring.io/projects/spring-boot" },
  { name: "Gradle", url: "https://gradle.org/" },
  { name: "Terraform", url: "https://developer.hashicorp.com/terraform" },
  { name: "Ansible", url: "https://www.ansible.com/" },
  { name: "Google Cloud", url: "https://cloud.google.com/" },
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
    text: "Type your BoardGameGeek username, or several separated by commas, and adjust the options if you like.",
  },
  {
    title: "Generate",
    text: "Click \"Generate Wallpaper\".",
  },
  {
    title: "Keep, tweak or download",
    text: "Bookmark the result, open the settings panel to change the options, or download it as a PNG.",
  },
];

const highlights: ToolHighlight[] = [
  {
    title: "Your shelf by love",
    text: "Size the tiles by plays, your rating, the BGG rating or the BGG weight, so favourites or heavy games stand out at a glance.",
  },
  {
    title: "Rainbow shelf",
    text: "Sort the covers by their dominant colour for a gradient wall, or by name, plays, ratings or weight.",
  },
  {
    title: "Group walls",
    text: "Combine up to ten collections, for a game group, a club or a café. Coloured badges and a legend show who owns what.",
  },
  {
    title: "Download as PNG",
    text: "Export the wall at an exact resolution, from a phone lock screen to 4K and ultrawide, filling the frame without gaps.",
  },
  {
    title: "Photo mosaic",
    text: "Rebuild any picture out of your own covers and download it. The picture stays in your browser.",
  },
  {
    title: "Owned games first",
    text: "Owned games are always on the wall. Games marked as previously owned are added only if you turn that option on.",
  },
];

const notes: string[] = [
  "Anyone can use the hosted site without signing up. Only the BoardGameGeek username is needed.",
  "Game data and cover pictures come from BoardGameGeek.",
  "Sorting or sizing by weight looks the weight up for each game, so the first such wall of a large collection takes a while. After that it is cached.",
  "Self-hosting needs Java 21 and a BoardGameGeek API token. The hosted site is the easier way.",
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
            collection into a wallpaper. Enter a BoardGameGeek username and
            every cover lands on one wall: for a desktop background, a
            second-screen display or a poster. Make the games you play most
            bigger, sort the shelf into a rainbow, combine a whole game
            group&apos;s collections, and download the result as a PNG or a
            photo mosaic.
          </p>
          <p>
            The hosted site needs no sign-up. Running your own copy takes a
            tiny bit of dev experience; the README explains every step.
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
