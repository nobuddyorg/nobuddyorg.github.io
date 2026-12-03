import { getToolPageData } from "../toolPage";
import ProcrastinationBuddyClient from "./client";
import JsonLd from "../../components/JsonLd";

const { title, github, metadata, jsonLd, jsonLdId } =
  getToolPageData("procrastinationbuddy");

export { metadata };

export default function ProcrastinationBuddyPage() {
  return (
    <>
      <JsonLd id={jsonLdId} data={jsonLd} />
      <ProcrastinationBuddyClient title={title} githubUrl={github} />
    </>
  );
}
