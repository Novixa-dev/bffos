import type { Metadata } from "next";
import { InformationPage } from "../section-page";
import { sectionsContent } from "../sections-content";

const content = sectionsContent.governance;

export const metadata: Metadata = {
  title: content.title,
  description: content.description,
};

export default function Page() {
  return <InformationPage content={content} />;
}
