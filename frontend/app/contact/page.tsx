import type { Metadata } from "next";
import { JsonLd } from "../json-ld";
import { InformationPage } from "../section-page";
import { sectionsContent } from "../sections-content";
import { breadcrumbJsonLd, buildPageMetadata, webPageJsonLd } from "../seo";

const content = sectionsContent.contact;

export const metadata: Metadata = buildPageMetadata({
  title: content.title,
  description: content.description,
  path: "/contact",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({ title: content.title, description: content.description, path: "/contact", type: "ContactPage" }),
          breadcrumbJsonLd([
            { name: "الرئيسية", path: "/" },
            { name: content.title, path: "/contact" },
          ]),
        ]}
      />
      <InformationPage content={content} />
    </>
  );
}
