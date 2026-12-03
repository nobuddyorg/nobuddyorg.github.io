import { getToolPageData } from "../toolPage";
import RideMergeBuddyClient from "./client";
import JsonLd from "../../components/JsonLd";

const { title, github, metadata, jsonLd, jsonLdId } =
  getToolPageData("ridemergebuddy");

export { metadata };

export default function RideMergeBuddyPage() {
  return (
    <>
      <JsonLd id={jsonLdId} data={jsonLd} />
      <RideMergeBuddyClient title={title} githubUrl={github} />
    </>
  );
}
