import type { Metadata } from "next";
import { SectionPage } from "../section-page";
import { workContent } from "./content";
import { WorkSections } from "./work-sections";

export const metadata: Metadata = {
  title: workContent.sectors.title,
  description: workContent.sectors.description,
};

export default function WorkPage() {
  return (
    <SectionPage title={workContent.sectors.title} description={workContent.sectors.description}>
      <WorkSections withPageHeading />
    </SectionPage>
  );
}
