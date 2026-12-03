import { getToolPageData } from "../toolPage";
import PixelBuddyClient from "./client";
import JsonLd from "../../components/JsonLd";

const { title, github, liveUrl, metadata, jsonLd, jsonLdId } =
  getToolPageData("pixelbuddy");

export { metadata };

export default function PixelBuddyPage() {
  return (
    <>
      <JsonLd id={jsonLdId} data={jsonLd} />
      <PixelBuddyClient title={title} githubUrl={github} liveUrl={liveUrl} />
    </>
  );
}
