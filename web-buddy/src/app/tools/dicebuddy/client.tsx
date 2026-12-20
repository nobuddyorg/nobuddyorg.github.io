import ToolClientPage, {
  type ToolStep,
  type ToolHighlight,
} from "../../components/ToolClientPage";
import { ToolScreenshot } from "../../components/ToolScreenshots";
import { TechStackItem } from "../../components/ToolTechStack";

const screenshots: ToolScreenshot[] = [
  {
    src: "roll.webp",
    alt: "Every Roll With Its Odds",
    text: "Build a pool with the dice buttons or type notation such as 2d6+1d8, then roll. Next to the total you see the exact chance of rolling exactly that, at least that and at most that, computed, never simulated. Every roll comes from your browser's cryptographic random generator. 3D dice tumble across a table first, and a world skin such as desert, ocean, arcane or cyberpunk dresses the dice, the table and the whole app.",
  },
  {
    src: "session.webp",
    alt: "How Lucky Was Tonight?",
    text: "Rolls are collected in a session. The evaluation sets what you rolled against the exact distribution, places your luck on a meter, draws a luck curve with the range random sessions fall into, and points out streaks and droughts. Switch on players to compare everyone's luck.",
  },
  {
    src: "calculator.webp",
    alt: "Ask the Calculator",
    text: "Ask for the chance of a sum or of at least k dice showing a face, and compare pools side by side. \"Until it works\" says how many tries a result takes, and \"Which dice?\" turns it around: give it the chance you want and it finds the pools that come closest.",
  },
  {
    src: "bench.webp",
    alt: "Learn and Test",
    text: "Switch on Learn and the dice workshop in Settings. Learn shows the sum of more and more dice turning into a bell curve. On the workshop's test bench you tap what your physical die shows: a chi-square test says up front how many rolls it needs, then whether the die is fair or which face comes up too often.",
  },
  {
    src: "desktop-roll.webp",
    alt: "Roll on a Big Screen",
    text: "On a computer the dice, 3D ones included, land in a tray: the total and its odds on top, the dice large in the middle, and below them a button per die and a big Roll button (Space rolls too). Beside the tray: whose turn it is, favourites and the session so far.",
  },

  {
    src: "desktop-session.webp",
    alt: "The Session as a Dashboard",
    text: "The session at a glance: luck, the number of rolls and the rarest roll along the top, rolled vs. expected and notable results next to the luck curve and every player's luck, and the full roll log below.",
  },
  {
    src: "desktop-calculator.webp",
    alt: "The Question as One Sentence",
    text: "On a computer the calculator reads like a question you edit in place: the dice, the comparison and the value. Join pools with \"or\" to compare them, and click a bar of the chart or a row of the table of every total to ask about that total.",
  },
];

const techStack: TechStackItem[] = [
  { name: "Next.js", url: "https://nextjs.org/" },
  { name: "React", url: "https://react.dev/" },
  { name: "TypeScript", url: "https://www.typescriptlang.org/" },
  { name: "Tailwind CSS", url: "https://tailwindcss.com/" },
  { name: "WebRTC", url: "https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API" },
  { name: "IndexedDB", url: "https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API" },
  { name: "PWA", url: "https://web.dev/progressive-web-apps/" },
  { name: "Vitest", url: "https://vitest.dev/" },
  { name: "fast-check", url: "https://fast-check.dev/" },
  { name: "Playwright", url: "https://playwright.dev/" },
  { name: "GitHub Pages", url: "https://pages.github.com/" },
];

const needs: string[] = [
  "A current browser on a phone, tablet or computer",
  "No account and nothing to install",
  "A network connection on the first visit",
];

const steps: ToolStep[] = [
  {
    title: "Pick your dice",
    text: "Open the app and add dice with the buttons, or type notation such as 2d6+1d8, d% or 3d[1,1,2].",
  },
  {
    title: "Roll",
    text: "Tap Roll. The result shows the total and the exact chance of exactly, at least and at most that total.",
  },
  {
    title: "Keep playing",
    text: "Every roll lands in the session. To count luck per person, switch on players in Settings, under Features.",
  },
  {
    title: "See how lucky you were",
    text: "Open Session for the evaluation: rolled vs. expected, the luck meter, the luck curve, streaks and droughts.",
  },
];

const highlights: ToolHighlight[] = [
  {
    title: "Extras when you want them",
    text: "DiceBuddy starts with the essentials. Under Settings, Features, switch on about twenty extras: favourites, hidden rolls, real dice, table mode, players with a start-player picker and a turn timer, the session card, long-term statistics, shared sessions, the dice workshop, Learn with an odds quiz, cheat sheets, trophies, smart dice and more.",
  },
  {
    title: "Provably fair shared sessions",
    text: "Devices connect directly by scanning codes. The host rolls for everyone with a commit-reveal scheme, and every guest checks at the end that no roll was changed.",
  },
  {
    title: "Real dice, hidden rolls, table mode",
    text: "Enter what your physical dice show for the same odds and statistics, keep a result covered until tapped, or put a big result in the middle of the table.",
  },
  {
    title: "Custom and named dice",
    text: "Dice with your own faces or symbols. In the dice workshop, name your real dice and follow their luck across sessions; one that keeps letting you down can go to dice jail.",
  },
  {
    title: "The formula behind every figure",
    text: "Every figure has an info button with the formula and the inputs it used.",
  },
  {
    title: "Long-term statistics",
    text: "The luckiest and unluckiest sessions, the rarest roll, luck per player and per named die, and rolls per month.",
  },
];

const notes: string[] = [
  "Rolls, sessions and settings are kept in your browser's storage on this device. Export them as JSON or CSV, or delete them in Settings.",
  "A shared session connects the devices directly (WebRTC). To find a path between devices on different networks, a public STUN server by Google may see your IP address, never your rolls or names. Turn it off in Settings; then only devices on the same network can connect.",
  "Probabilities are exact, not simulated. Only the law of large numbers page runs a seeded simulation, and says so.",
  "There are no game mechanics such as advantage, keeping or dropping dice, rerolls or exploding dice.",
];

export default function DiceBuddyClient({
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
      githubLabel="DiceBuddy GitHub"
      githubText="View the repository on GitHub"
      imageDir="/images/dice-buddy"
      screenshots={screenshots}
      media="image"
      techStack={techStack}
      needs={needs}
      steps={steps}
      highlights={highlights}
      notes={notes}
      description={
        <p><strong>DiceBuddy</strong> is a dice roller that tells you how likely every result was. Roll 2d6+1d8, and next to the total you see the exact chance of rolling exactly that, at least that and at most that. Behind it sits a small statistics lab: a probability calculator, luck statistics for your session, a test bench for loaded dice and provably fair shared rolls. It starts with the essentials, and the extras are switched on in Settings. No account, no tracking, everything stays on your device, and it works offline once loaded. Available in English, German, Spanish, French, Italian, Dutch and Polish.</p>
      }
    />
  );
}
