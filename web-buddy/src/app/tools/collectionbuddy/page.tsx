import { getToolPageData } from "../toolPage";
import CollectionBuddyClient from "./client";
import JsonLd from "../../components/JsonLd";

const { title, github, liveUrl, metadata, jsonLd, jsonLdId } =
  getToolPageData("collectionbuddy");

export { metadata };

export default function CollectionBuddyPage() {
  return (
    <>
      <JsonLd id={jsonLdId} data={jsonLd} />
      <CollectionBuddyClient title={title} githubUrl={github} liveUrl={liveUrl} />
    </>
  );
}
