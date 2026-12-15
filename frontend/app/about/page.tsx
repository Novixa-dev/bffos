import type { Metadata } from "next";
import { JsonLd } from "../json-ld";
import { InformationPage } from "../section-page";
import { sectionsContent } from "../sections-content";
import { breadcrumbJsonLd, buildPageMetadata, webPageJsonLd } from "../seo";

const content = sectionsContent.about;

export const metadata: Metadata = buildPageMetadata({
  title: content.title,
  description: content.description,
  path: "/about",
  image: content.image,
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({ title: content.title, description: content.description, path: "/about", type: "AboutPage" }),
          breadcrumbJsonLd([
            { name: "الرئيسية", path: "/" },
            { name: content.title, path: "/about" },
          ]),
        ]}
      />
      <InformationPage content={content} />
    </>
  );
}
