import type { Metadata } from "next";
import { InformationPage } from "../section-page";
import { sectionsContent } from "../sections-content";

const content = sectionsContent.branches;

export const metadata: Metadata = {
  title: content.title,
  description: content.description,
};

export default function Page() {
  return <InformationPage content={content} />;
}
