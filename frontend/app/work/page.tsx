import type { Metadata } from "next";
import { JsonLd } from "../json-ld";
import { SectionPage } from "../section-page";
import { breadcrumbJsonLd, buildPageMetadata, webPageJsonLd } from "../seo";
import { workContent } from "./content";
import { WorkSections } from "./work-sections";

export const metadata: Metadata = buildPageMetadata({
  title: workContent.sectors.title,
  description: workContent.sectors.description,
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            title: workContent.sectors.title,
            description: workContent.sectors.description,
            path: "/work",
            type: "CollectionPage",
          }),
          breadcrumbJsonLd([
            { name: "الرئيسية", path: "/" },
            { name: workContent.sectors.title, path: "/work" },
          ]),
        ]}
      />
      <SectionPage title={workContent.sectors.title} description={workContent.sectors.description}>
        <WorkSections withPageHeading />
      </SectionPage>
    </>
  );
}
