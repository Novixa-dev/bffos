import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";
import { JsonLd } from "../../json-ld";
import { SectionPage } from "../../section-page";
import { breadcrumbJsonLd, buildPageMetadata, webPageJsonLd } from "../../seo";
import { WorkSections } from "../../work/work-sections";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);
  return buildPageMetadata({
    locale: raw,
    title: dict.work.title,
    description: dict.work.description,
    path: "/work",
  });
}

export default async function WorkPage({ params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);

  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            title: dict.work.title,
            description: dict.work.description,
            path: "/work",
            type: "CollectionPage",
            locale: raw,
          }),
          breadcrumbJsonLd([
            { name: dict.nav.home, path: "/" },
            { name: dict.work.title, path: "/work" },
          ], raw),
        ]}
      />
      <SectionPage title={dict.work.title} description={dict.work.description} locale={raw}>
        <WorkSections withPageHeading locale={raw} />
      </SectionPage>
    </>
  );
}
