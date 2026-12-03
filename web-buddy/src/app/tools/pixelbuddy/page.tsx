import { getToolPageData } from "../toolPage";
import PixelBuddyClient from "./client";
import JsonLd from "../../components/JsonLd";
import Header from "../../components/Header";

const { title, github, liveUrl, metadata, jsonLd, jsonLdId } =
  getToolPageData("pixelbuddy");

export { metadata };

export default function PixelBuddyPage() {
  return (
    <>
      <JsonLd id={jsonLdId} data={jsonLd} />
      <Header />
      <PixelBuddyClient title={title} githubUrl={github} liveUrl={liveUrl} />
    </>
  );
}
