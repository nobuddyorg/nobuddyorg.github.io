import { getToolPageData } from "../toolPage";
import DiceBuddyClient from "./client";
import JsonLd from "../../components/JsonLd";

const { title, github, liveUrl, metadata, jsonLd, jsonLdId } =
  getToolPageData("dicebuddy");

export { metadata };

export default function DiceBuddyPage() {
  return (
    <>
      <JsonLd id={jsonLdId} data={jsonLd} />
      <DiceBuddyClient title={title} githubUrl={github} liveUrl={liveUrl} />
    </>
  );
}
