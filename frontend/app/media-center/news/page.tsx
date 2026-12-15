import type { Metadata } from "next";
import { HomeNews } from "../../home-news/home-news";
import { JsonLd } from "../../json-ld";
import { SectionPage } from "../../section-page";
import { breadcrumbJsonLd, buildPageMetadata, webPageJsonLd } from "../../seo";

const title = "جميع الأخبار";
const description = "تصفّح أخبار المؤسسة وفعالياتها وتقاريرها حسب التصنيف.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/media-center/news",
});

export default function NewsArchivePage() {
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({ title, description, path: "/media-center/news", type: "CollectionPage" }),
          breadcrumbJsonLd([
            { name: "الرئيسية", path: "/" },
            { name: "المركز الإعلامي", path: "/media-center" },
            { name: title, path: "/media-center/news" },
          ]),
        ]}
      />
      <SectionPage title={title} description={description}><HomeNews archive /></SectionPage>
    </>
  );
}
