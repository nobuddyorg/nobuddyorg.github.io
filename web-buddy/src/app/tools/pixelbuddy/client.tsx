import ToolClientPage, {
  type ToolStep,
  type ToolHighlight,
} from "../../components/ToolClientPage";
import { ToolScreenshot } from "../../components/ToolScreenshots";
import { TechStackItem } from "../../components/ToolTechStack";

const screenshots: ToolScreenshot[] = [
  {
    src: "home.webp",
    alt: "Three PixelBuddy home screens: a pirate island by day, a synthwave highway at dusk with neon-line icons, and Arabian nights after dark",
    title: "A home screen that looks like a game",
    text: "A big pixel clock, the date, your battery as a game-style HP bar and the weather above your favorite apps. Every app icon is redrawn in pixels or as glowing neon lines, a retro world can lie behind them, and a compact alphabet sits by the screen edge, where your thumb is.",
  },
  {
    src: "worlds.webp",
    alt: "Nine of the thirteen retro worlds by day, at dusk and at night",
    title: "Thirteen retro worlds",
    text: "Put a world inspired by classic games behind your apps: a pirate island, a haunted mansion, a lava castle, deep space and more. Each is lit by the time of day and most keep rare surprises, like a dragon or a genie. World of the day shows another one every day, and your wallpaper can follow.",
  },
  {
    src: "pets.webp",
    alt: "The thirteen kinds of pixel pet in four colors",
    title: "A pixel pet by the search",
    text: "Choose one of 13 kinds, from critter, pup and bunny to baby dragon, ghost and octopus. It sleeps at night, snacks while the phone charges and says hello when you tap it. Long-press it for a treat, a wash or a game of ball. It never asks for anything.",
  },
  {
    src: "sky.webp",
    alt: "Home on a calm evening with stars and a sleeping pet, next to the settings that explain the skies",
    title: "A sky that calms down with you",
    text: "Clouds gather while you use apps and clear when you put the phone down. A storm cloud hints that a time limit is near, and the stars come out after a calm evening. It is off until you turn it on, shows no numbers unless you ask, and what it reads stays on your phone.",
  },
  {
    src: "find.webp",
    alt: "Dragging along the alphabet rail and searching for apps",
    title: "Any app in one drag",
    text: "Drag along the alphabet to jump to any letter, with a small vibration per letter, or swipe up and type. The search finds apps, their shortcuts, your groups, settings pages and, if you allow it, contacts. Nothing found? Search the web, the map or the Play Store instead.",
  },
  {
    src: "icon-editor.webp",
    alt: "The icon style editor with neon lines and with 16-bit pixels",
    title: "Your icons, your style",
    text: "Pick a preset or make your own style in the live editor: pixels, neon lines or the apps' own icons, colors, shapes and more. Icon packs made for other launchers work too, and single apps can get their own style, picture or name.",
  },
  {
    src: "cartridge.webp",
    alt: "Preview of a shared cartridge with its look on a small home, next to the list of what is shared",
    title: "Setups you can swap and share",
    text: "Cartridges are saved setups, such as Work or Night, that change the home screen at once. Put one in by hand, or let an NFC sticker, your Wi-Fi or a place do it. Share one with a friend, who sees a preview first; your apps and limits stay out unless you tick them.",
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
    title: "As retro as you like",
    text: "One tap on Retro, Mixed or Clean sets it all. Or choose each yourself: a pixel, slim or analog clock, the phone's own font, or your own picture as the background.",
  },
  {
    title: "App groups",
    text: "Put apps together under a pixel symbol. Groups open in place, and suggested groups are only added when you tap them.",
  },
  {
    title: "Time limits and focus mode",
    text: "Opt-in daily limits per app, a focus mode that pauses chosen apps for a while or on a schedule, and a few seconds to breathe before chosen apps open.",
  },
  {
    title: "More on home, if you want it",
    text: "Notification dots, music controls, your next calendar event and one widget. All of it is off until you turn it on.",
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
  "To update, install the new release's APK over the old one; your settings stay. PixelBuddy never checks for new versions itself, but the open-source app Obtainium can do it for you.",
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
          <p className="text-sm">The pictures are drawn by PixelBuddy&apos;s own code, with sample apps in place of real ones.</p>
        </>
      }
    />
  );
}
