import ToolClientPage from "../../components/ToolClientPage";
import { ToolScreenshot } from "../../components/ToolScreenshots";
import { TechStackItem } from "../../components/ToolTechStack";

const screenshots: ToolScreenshot[] = [
  {
    src: "home.webp",
    alt: "PixelBuddy home screen with pixel icons and the same home with neon-line icons",
    title: "A home screen that looks like a game",
    text: "A big pixel clock, the date, your battery as a game-style HP bar and the weather above your favorite apps, on a dithered sunset sky. Every app icon is redrawn in pixels or as glowing neon lines, and a compact alphabet sits by the screen edge, where your thumb is.",
  },
  {
    src: "world.webp",
    alt: "A real phone running PixelBuddy with the pixel pet, next to four skies that follow the day",
    title: "A sky that calms down with you",
    text: "If you like, home becomes a calm pixel world that gets quieter the less you use your phone. Clouds gather while you use apps and clear when you put the phone down, a storm cloud hints that a time limit is near, and the stars come out after a calm evening. A small pixel pet naps when it is calm. It is all off until you turn it on, and what it reads stays on your phone.",
  },
  {
    src: "find.webp",
    alt: "Dragging along the alphabet rail and searching for apps",
    title: "Any app in one drag",
    text: "Drag along the alphabet to jump to any letter, with a small vibration per letter, or swipe up and type. The search finds apps, their shortcuts, your groups and settings pages, forgives missing accents and matches initials. Nothing found? It searches the web instead.",
  },
  {
    src: "icon-editor.webp",
    alt: "The icon style editor with a live preview and presets",
    title: "Your icons, your style",
    text: "Pick one of the presets or make your own style in the live editor: pixels or neon lines, colours and more. Single apps can get their own style, a picture of your choice or a name of your own.",
  },
];

const techStack: TechStackItem[] = [
  { name: "Kotlin", url: "https://kotlinlang.org/" },
  { name: "Jetpack Compose", url: "https://developer.android.com/compose" },
  { name: "DataStore", url: "https://developer.android.com/topic/libraries/architecture/datastore" },
  { name: "Robolectric", url: "https://robolectric.org/" },
  { name: "Roborazzi", url: "https://github.com/takahirom/roborazzi" },
  { name: "PIT", url: "https://pitest.org/" },
  { name: "GitHub Actions", url: "https://github.com/features/actions" },
];

export default function PixelBuddyClient({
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
      githubLabel="PixelBuddy GitHub"
      githubText="View the repository on GitHub"
      imageDir="/images/pixel-buddy"
      screenshots={screenshots}
      media="image"
      techStack={techStack}
      description={
        <>
          <p><strong>PixelBuddy</strong> is a free, open-source Android launcher that turns your home screen into a calm, retro pixel-art game screen. Installing it doesn&apos;t remove or change anything else: your apps, data, notifications and lock screen stay as they are, and you can switch back to your old home screen at any time. No ads, no tracking, no accounts; its only network access is the optional weather.</p>
          <br />
          <p><strong>Download.</strong> PixelBuddy isn&apos;t in Google Play yet. Get the APK for Android 10 or newer from the <a href="https://github.com/nobuddyorg/PixelBuddy/releases/latest" target="_blank" rel="noopener noreferrer" title="PixelBuddy releases">latest release on GitHub</a>; the <a href="https://github.com/nobuddyorg/PixelBuddy#install" target="_blank" rel="noopener noreferrer" title="How to install PixelBuddy">README explains how to install it</a>. Available in English and German.</p>
          <br />
          <p className="text-sm">The screenshots show real apps. Their names and icons belong to their owners; PixelBuddy isn&apos;t affiliated with them.</p>
        </>
      }
    />
  );
}
