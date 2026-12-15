import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailPage } from "../../../../detail-page";
import { isLocale, LOCALES } from "../../../../i18n/config";
import { getDictionary } from "../../../../i18n/dictionaries";
import { JsonLd } from "../../../../json-ld";
import { breadcrumbJsonLd, buildPageMetadata, webPageJsonLd } from "../../../../seo";
import { workContent } from "../../../../work/content";

type Props = { params: Promise<{ locale: string; id: string }> };

async function findSector({ params }: Props) {
  const { locale: raw, id } = await params;
  if (!isLocale(raw)) notFound();
  const sector = workContent.sectors.items.find((item) => item.id === id);
  if (!sector) notFound();
  return { locale: raw, sector };
}

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    workContent.sectors.items.map(({ id }) => ({ locale, id }))
  );
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { locale, sector } = await findSector(props);
  const t = getDictionary(locale).work.sectors[sector.id];
  return buildPageMetadata({
    locale,
    title: t?.title ?? sector.title,
    description: t?.description ?? sector.description,
    path: `/work/sectors/${sector.id}`,
  });
}

export default async function SectorDetailPage(props: Props) {
  const { locale, sector } = await findSector(props);
  const dict = getDictionary(locale);
  const t = dict.work.sectors[sector.id];
  const title = t?.title ?? sector.title;
  const description = t?.description ?? sector.description;
  const tag = t?.tag ?? sector.tag;
  const path = `/work/sectors/${sector.id}`;

  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({ title, description, path, locale }),
          breadcrumbJsonLd([
            { name: dict.nav.home, path: "/" },
            { name: dict.work.title, path: "/work" },
            { name: title, path },
          ], locale),
        ]}
      />
      <DetailPage
        locale={locale}
        title={title}
        description={description}
        sections={sector.sections}
        links={sector.links}
        heading={dict.detail.sectorHeading}
        parent={{ label: dict.work.title, href: "/work" }}
        facts={tag ? [{ label: dict.detail.workField, value: tag }] : []}
      />
    </>
  );
}
