import ToolClientPage, {
  type ToolHighlight,
} from "../../components/ToolClientPage";
import { ToolScreenshot } from "../../components/ToolScreenshots";
import { TechStackItem } from "../../components/ToolTechStack";

const imageDir = "/images/ridemerge-buddy";

const screenshots: ToolScreenshot[] = [
  {
    src: "login",
    alt: "Strava Login",
    text: "Login securely with Strava OAuth. No additional credentials required. Your data stays safe and synced automatically with your Strava account.",
  },
  {
    src: "table",
    alt: "Activity Table",
    text: "View your recent Strava activities in a detailed table. Click a row to see full details, including distance, duration, elevation, and route map. Easily see the most relevant data about your activities for quick analysis.",
  },
  {
    src: "merge",
    alt: "Merge Activities",
    text: "Select multiple activities and merge them into a new one. Merged activities are highlighted for clarity. This helps clean up duplicates or combine segmented rides effortlessly.",
  },
];

const techStack: TechStackItem[] = [
  { name: "Angular", url: "https://angular.io/" },
  { name: "Spring Boot", url: "https://spring.io/projects/spring-boot" },
  { name: "Groovy", url: "https://groovy-lang.org/" },
  { name: "Strava API", url: "https://developers.strava.com/" },
  { name: "Google Maps API", url: "https://developers.google.com/maps" },
  { name: "Gradle", url: "https://gradle.org/" },
];

const highlights: ToolHighlight[] = [
  {
    title: "Pick two or more",
    text: "Checkboxes selected activities in the table. The merge button became active as soon as two or more were ticked.",
  },
  {
    title: "One new activity",
    text: "A merge took a few seconds, then the table reloaded with the new activity marked.",
  },
  {
    title: "How it was hosted",
    text: "The frontend ran on GitHub Pages, the backend on one small cloud server. Both have been taken down.",
  },
  {
    title: "Bring your own keys",
    text: "Running it yourself needed your own Strava API application and a Google Maps key.",
  },
];

const notes: string[] = [
  "Strava restricted API access to subscription accounts. Without a Strava subscription the app can no longer sign in or read activities.",
  "Development has stopped and there is no hosted version any more. The code stays on GitHub.",
];

export default function RideMergeBuddyClient({
  title,
  githubUrl,
}: {
  title: string;
  githubUrl: string;
}) {
  return (
    <ToolClientPage
      title={title}
      githubUrl={githubUrl}
      githubLabel="RideMergeBuddy GitHub"
      githubText="View the repository on GitHub"
      imageDir={imageDir}
      screenshots={screenshots}
      media="video"
      techStack={techStack}
      highlights={highlights}
      highlightsTitle="How it worked"
      notes={notes}
      description={
        <>
          <p className="rounded-xl border-2 border-dashed border-dash px-4 py-3 text-foreground">
            <strong>Discontinued:</strong> Strava restricted API access to
            subscription accounts, so RideMergeBuddy can no longer
            authenticate or read activities. Development has stopped and
            the hosted app is no longer running.
          </p>
          <p><strong>RideMergeBuddy</strong> lets you view and merge your Strava activities seamlessly. Select multiple rides or runs, merge them into a new activity, and track everything in one place.</p>
        </>
      }
    />
  );
}
