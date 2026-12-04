import { Brief } from "@/components/brief/Brief";
import { buildBriefMetadata } from "../../shell";

export const metadata = buildBriefMetadata("en");

export default function Page() {
  return <Brief locale="en" />;
}
