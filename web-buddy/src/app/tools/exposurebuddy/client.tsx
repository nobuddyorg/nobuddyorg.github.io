import ToolClientPage, {
  type ToolStep,
  type ToolHighlight,
} from "../../components/ToolClientPage";
import { ToolScreenshot } from "../../components/ToolScreenshots";
import { TechStackItem } from "../../components/ToolTechStack";

const screenshots: ToolScreenshot[] = [
  {
    src: "before-after.webp",
    alt: "Before and After",
    text: "One frame split down the middle: on the left a single photo from a burst of an ice hockey warm-up with the skaters in motion, on the right the long exposure, where the same rink is empty apart from faint ghosts. The static scene stays sharp, whatever moved fades away.",
  },
  {
    src: "picker.webp",
    alt: "Pick Your Burst",
    text: "Choose a burst of photos shot from one spot, leave out single frames, optionally mark the one the others should line up on, and pick an output size. Nothing is uploaded, the photos are only read by your browser.",
  },
  {
    src: "progress.webp",
    alt: "Aligning and Stacking",
    text: "Each photo is matched against the reference with feature detection and RANSAC, warped onto the static scene and stacked in Web Workers. A photo that doesn't line up or is blurred is left out and reported instead of being blended in.",
  },
  {
    src: "result.webp",
    alt: "Tune the Result",
    text: "Adjust ghosts, motion blur and glow with live sliders, or switch to light trails to keep headlights at full strength. Compare against an original, then save the JPEG with the burst's shooting date or hand it to your phone's share sheet.",
  },
];

const techStack: TechStackItem[] = [
  { name: "Next.js", url: "https://nextjs.org/" },
  { name: "React", url: "https://react.dev/" },
  { name: "TypeScript", url: "https://www.typescriptlang.org/" },
  { name: "Tailwind CSS", url: "https://tailwindcss.com/" },
  { name: "Web Workers", url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API" },
  { name: "PWA", url: "https://web.dev/progressive-web-apps/" },
  { name: "Vitest", url: "https://vitest.dev/" },
  { name: "Playwright", url: "https://playwright.dev/" },
  { name: "GitHub Pages", url: "https://pages.github.com/" },
];

const needs: string[] = [
  "A current Chrome, Edge, Firefox or Safari (17 or later)",
  "10 to 50 photos taken from one spot, or a single photo",
  "No account and nothing to install",
  "A network connection on the first visit",
];

const steps: ToolStep[] = [
  {
    title: "Shoot a burst",
    text: "Brace the phone, keep the same framing and take 10 to 50 photos in a row. Lock focus and exposure if your camera app can.",
  },
  {
    title: "Pick the photos",
    text: "Open the app, tap \"Choose photos\" and select the whole burst.",
  },
  {
    title: "Combine",
    text: "Tap Combine. The progress screen names each stage and shows what happened to every photo.",
  },
  {
    title: "Adjust the result",
    text: "Drag Ghosts, Blur and Glow, and compare with one of the original photos.",
  },
  {
    title: "Save or share",
    text: "\"Save image\" writes a JPEG. On a phone, Share hands it to the share sheet.",
  },
];

const highlights: ToolHighlight[] = [
  {
    title: "One photo is enough",
    text: "Pick a single photo and the people in it become motion blur, a smear, liquid or smoke while the scene stays sharp.",
  },
  {
    title: "Remove what moved",
    text: "Leave out people, vehicles and animals together with their shadows. The uncovered spots are filled from their surroundings.",
  },
  {
    title: "Streaks along the path",
    text: "Blur follows each person or vehicle from photo to photo and draws it as one streak.",
  },
  {
    title: "Paint where ghosts stay",
    text: "Brush \"Empty scene\" or \"Keep ghosts\" onto parts of the picture, with undo for the last strokes.",
  },
  {
    title: "Correct the detection",
    text: "\"Show who was found\" numbers each detected person. Tap one, a statue for instance, to leave it as photographed.",
  },
  {
    title: "Installable, works offline",
    text: "On the first visit the app stores itself on the device (about 1 MB). After that it opens and combines without a network.",
  },
];

const notes: string[] = [
  "The app takes up to 100 photos. A large burst may come out smaller than chosen, depending on how much memory the device has.",
  "Finding people downloads a model of about 83 MB once. It runs on your device.",
  "Reloading the page forgets the burst and the result, so save first.",
  "Keep the app in front while it combines: a phone may pause or close a tab in the background.",
];

export default function ExposureBuddyClient({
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
      githubLabel="ExposureBuddy GitHub"
      githubText="View the repository on GitHub"
      imageDir="/images/exposure-buddy"
      screenshots={screenshots}
      media="image"
      techStack={techStack}
      needs={needs}
      steps={steps}
      highlights={highlights}
      notes={notes}
      description={
        <p><strong>ExposureBuddy</strong> turns a burst of phone photos into a long exposure. It lines every photo up on the static scene and stacks them: the houses stay sharp, whatever moved fades into a translucent ghost, and headlights become light trails. Everything runs in your browser, so your photos never leave the device.</p>
      }
    />
  );
}
