import { Brief } from "@/components/brief/Brief";
import { buildBriefMetadata } from "../../../shell";

export const metadata = buildBriefMetadata("vi");

export default function Page() {
  return <Brief locale="vi" />;
}
