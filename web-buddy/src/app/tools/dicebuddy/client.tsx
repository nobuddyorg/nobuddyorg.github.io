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
    text: "Build a pool with the dice buttons or type notation such as 2d6+1d8, then roll. Next to the total you see the exact chance of rolling exactly that, at least that and at most that, computed, never simulated. Every roll comes from your browser's cryptographic random generator.",
  },
  {
    src: "session.webp",
    alt: "How Lucky Was Tonight?",
    text: "Rolls are collected in a session. The evaluation sets what you rolled against the exact distribution, places your luck on a meter, draws a luck curve with the range random sessions fall into, and points out streaks, droughts and the rarest results, per player if you add players.",
  },
  {
    src: "calculator.webp",
    alt: "Ask the Calculator",
    text: "Ask for the chance of a sum or of at least k dice showing a face, and compare pools side by side. \"Until it works\" says how many tries a result takes, and \"Which dice?\" turns it around: give it the chance you want and it finds the pools that come closest.",
  },
  {
    src: "bench.webp",
    alt: "Learn and Test",
    text: "Watch the sum of more and more dice turn into a bell curve. On the test bench, tap what your physical die shows: a chi-square test says up front how many rolls it needs, then whether the die is fair or which face comes up too often.",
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
    text: "Every roll lands in the session. Add players if you want luck counted per person.",
  },
  {
    title: "See how lucky you were",
    text: "Open Session for the evaluation: rolled vs. expected, the luck meter, the luck curve, streaks and droughts.",
  },
];

const highlights: ToolHighlight[] = [
  {
    title: "Provably fair shared sessions",
    text: "Devices connect directly by scanning codes. The host rolls for everyone with a commit-reveal scheme, and every guest checks at the end that no roll was changed.",
  },
  {
    title: "Real dice too",
    text: "Switch on \"I roll real dice\" and enter what your physical dice show to get the same odds and statistics.",
  },
  {
    title: "Custom and named dice",
    text: "Dice with your own faces or symbols, and named dice of your own whose luck is followed across sessions. A die that keeps letting you down can go to dice jail.",
  },
  {
    title: "Hidden rolls and table mode",
    text: "Roll hidden to keep a result covered until tapped, or switch to table mode: large dice for the middle of the table, tap anywhere to roll.",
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
        <p><strong>DiceBuddy</strong> is a dice roller that tells you how likely every result was. Roll 2d6+1d8, and next to the total you see the exact chance of rolling exactly that, at least that and at most that. Behind it sits a small statistics lab: a probability calculator, luck statistics for your session, a test bench for loaded dice and provably fair shared rolls. No account, no tracking, everything stays on your device, and it works offline once loaded. Available in English and German.</p>
      }
    />
  );
}
