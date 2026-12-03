import ToolClientPage, {
  type ToolStep,
  type ToolHighlight,
} from "../../components/ToolClientPage";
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

const needs: string[] = [
  "An Android phone with Android 10 or newer",
  "The APK from the official GitHub releases page",
  "No account",
];

const steps: ToolStep[] = [
  {
    title: "Download the APK",
    text: (
      <>On your phone, open the <a href="https://github.com/nobuddyorg/PixelBuddy/releases/latest" target="_blank" rel="noopener noreferrer">latest release</a> and tap the APK file under Assets.</>
    ),
  },
  {
    title: "Allow the install",
    text: "Open the downloaded file. Android asks whether your browser or file manager may install unknown apps: allow it for this install. You can turn it off again afterwards.",
  },
  {
    title: "Install and set up",
    text: "Tap Install, then Open. A short setup lets you make PixelBuddy your home screen, pick favorites and choose the weather. Every step can be skipped.",
  },
  {
    title: "Switch back any time",
    text: "Settings → Apps → Choose default apps → Home app, then pick your old launcher.",
  },
];

const highlights: ToolHighlight[] = [
  {
    title: "App groups",
    text: "Put apps together under a pixel symbol. Groups open in place, and suggested groups are only added when you tap them.",
  },
  {
    title: "Cartridges",
    text: "Saved setups such as Work or Night change the home screen at once. Put one in by hand, NFC sticker, Wi-Fi or place.",
  },
  {
    title: "Time limits and focus mode",
    text: "Opt-in daily limits per app, and a focus mode that pauses chosen apps for 25 minutes to 4 hours or on weekday schedules.",
  },
  {
    title: "A pause before opening",
    text: "Chosen apps open after a few seconds to breathe, then you decide: open or cancel.",
  },
  {
    title: "Your own gestures",
    text: "Each swipe, the double tap and the long press can open search, all apps, notifications, settings or a chosen app, or lock the screen.",
  },
  {
    title: "Back up and move",
    text: "Settings → Back up & move exports everything to one file, so a new phone starts where the old one stopped.",
  },
];

const notes: string[] = [
  "Time limits, the pause and focus mode only act where PixelBuddy opens apps. Apps opened from notifications, widgets or recent apps are not stopped.",
  "With weather on, PixelBuddy talks only to Open-Meteo, over HTTPS.",
  "On Samsung phones, Auto Blocker can block the install. On Android 13 and newer, an APK from GitHub may need \"Allow restricted settings\" for notification or usage access.",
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
      needs={needs}
      steps={steps}
      highlights={highlights}
      notes={notes}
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
