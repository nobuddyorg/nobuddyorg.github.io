import ToolClientPage, {
  type ToolStep,
  type ToolHighlight,
} from "../../components/ToolClientPage";
import { ToolScreenshot } from "../../components/ToolScreenshots";
import { TechStackItem } from "../../components/ToolTechStack";

const screenshots: ToolScreenshot[] = [
  {
    src: "grid-light.png",
    alt: "PeekBuddy log: every change to a watched folder, newest first, with a gap row and the rows that closed it",
    title: "Every change, newest first",
    text: "The log lists every change in the folders you watch, newest first, and new rows arrive live. A gap, such as the time the engine was not running, is a row of its own, followed by the changes found when PeekBuddy compared the folder with what it knew before. Filter by name, kind and time.",
  },
  {
    src: "details-dark.png",
    alt: "PeekBuddy in the dark theme with the details pane open on a selected row",
    title: "Everything stored about a change",
    text: "Select a row to see everything stored about it: local and UTC time, kind, source, the watched root, the path, size and attributes. Nothing is opened or read: PeekBuddy never looks at the content of your files.",
  },
  {
    src: "watches-light.png",
    alt: "The Watches tab listing a watched folder with its state",
    title: "Watches that say when they are not live",
    text: "Add or remove folders, pause a watch and see its state in words: PeekBuddy tells you when a watch is not live instead of silently missing changes.",
  },
  {
    src: "settings-dark.png",
    alt: "The Settings tab with the retention, theme and autostart options",
    title: "Settings in plain text",
    text: "Retention limits, the theme and autostart (off until you switch it on). The settings file is plain text, and the diagnostics preview shows what would be copied before anything leaves your PC.",
  },
];

const techStack: TechStackItem[] = [
  { name: "Rust", url: "https://www.rust-lang.org/" },
  { name: "egui", url: "https://www.egui.rs/" },
  { name: "SQLite", url: "https://www.sqlite.org/" },
  { name: "Tracy", url: "https://github.com/wolfpld/tracy" },
  { name: "cargo-nextest", url: "https://nexte.st/" },
  { name: "cargo-mutants", url: "https://mutants.rs/" },
  { name: "GitHub Actions", url: "https://github.com/features/actions" },
];

const needs: string[] = [
  "Windows 11, x64 or arm64 (Windows 10 22H2 on a best-effort basis)",
  "The release zip from GitHub",
  "Folders on local drives: network shares are not supported",
  "No admin rights and no account",
];

const steps: ToolStep[] = [
  {
    title: "Download and verify",
    text: (
      <>Get the zip from the <a href="https://github.com/nobuddyorg/PeekBuddy/releases" target="_blank" rel="noopener noreferrer">releases page</a> and compare its SHA-256 with the SHA256SUMS file of that release.</>
    ),
    code: "Get-FileHash .\\peekbuddy-v<version>-x86_64-pc-windows-msvc.zip -Algorithm SHA256",
  },
  {
    title: "Unpack and start",
    text: "Unpack the zip anywhere and run peekbuddy.exe. If SmartScreen warns, choose \"More info\", then \"Run anyway\".",
  },
  {
    title: "Pick your folders",
    text: "In the welcome screens, type a path or press Browse. The chosen folders start recording at once.",
  },
  {
    title: "Read the log",
    text: "On the Log tab, search by name and narrow the list by kind of change and time span. The engine keeps recording when the window is closed.",
  },
];

const highlights: ToolHighlight[] = [
  {
    title: "Rules and notifications",
    text: "A rule shows a notification, or runs a program you chose, when matching changes reach a threshold within a time window.",
  },
  {
    title: "What changed since",
    text: "Press Ctrl+M to set a marker. \"Changes since\" folds the raw rows into created, deleted, modified and renamed files.",
  },
  {
    title: "CSV and JSON Lines export",
    text: "The Export menu writes the rows of the current filter. The command line does the same without opening a window.",
  },
  {
    title: "Portable mode",
    text: "An empty file named peekbuddy.portable next to the program keeps the data in a folder beside it, for example on a USB stick.",
  },
  {
    title: "Glob and regex filters",
    text: "The advanced row matches paths by gitignore-style glob or by regex, and the whole filter is one line you can copy.",
  },
  {
    title: "Clean removal",
    text: "No installer, no service, no driver and no scheduled task. The uninstall page lists the few things left behind.",
  },
];

const notes: string[] = [
  "It stores paths, names, sizes, attributes and timestamps, never the contents of your files.",
  "A file that is created and deleted again while the engine is not running is found by neither the log nor the rescan.",
  "By default it keeps 30 days and 2048 MB of history. Older entries are deleted.",
];

export default function PeekBuddyClient({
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
      githubLabel="PeekBuddy GitHub"
      githubText="View the repository on GitHub"
      imageDir="/images/peek-buddy"
      screenshots={screenshots}
      media="image"
      techStack={techStack}
      needs={needs}
      steps={steps}
      highlights={highlights}
      notes={notes}
      description={
        <>
          <p><strong>PeekBuddy</strong> silently watches your folders and logs every change in real time, so you can see what changed, when, and whether anything was missed. It is a single portable program for Windows 11 (x64 and arm64; Windows 10 22H2 on a best-effort basis): no installer, no login, no server, no tracking. The log never leaves your disk.</p>
          <br />
          <p><strong>Download.</strong> Releases are on <a href="https://github.com/nobuddyorg/PeekBuddy/releases" target="_blank" rel="noopener noreferrer" title="PeekBuddy releases">GitHub</a>. The first versions are not code-signed: SmartScreen shows &quot;Unknown publisher&quot; (choose &quot;More info&quot;, then &quot;Run anyway&quot;) and Smart App Control blocks the program where it is on. Every release carries checksums and a GitHub attestation for each file; <a href="https://github.com/nobuddyorg/PeekBuddy/blob/main/docs/how-to/verify-download.md" target="_blank" rel="noopener noreferrer" title="How to verify a download">here is how to verify them</a>.</p>
        </>
      }
    />
  );
}
