import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailPage } from "../../../detail-page";
import { JsonLd } from "../../../json-ld";
import { breadcrumbJsonLd, buildPageMetadata, webPageJsonLd } from "../../../seo";
import { workContent } from "../../content";

type Props = { params: Promise<{ id: string }> };

async function findSector({ params }: Props) {
  const { id } = await params;
  const sector = workContent.sectors.items.find((item) => item.id === id);
  if (!sector) notFound();
  return sector;
}

export function generateStaticParams() {
  return workContent.sectors.items.map(({ id }) => ({ id }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const sector = await findSector(props);
  return buildPageMetadata({
    title: sector.title,
    description: sector.description,
    path: `/work/sectors/${sector.id}`,
  });
}

export default async function SectorDetailPage(props: Props) {
  const sector = await findSector(props);
  const path = `/work/sectors/${sector.id}`;

  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({ title: sector.title, description: sector.description, path }),
          breadcrumbJsonLd([
            { name: "الرئيسية", path: "/" },
            { name: workContent.sectors.title, path: "/work" },
            { name: sector.title, path },
          ]),
        ]}
      />
      <DetailPage
        title={sector.title}
        description={sector.description}
        sections={sector.sections}
        links={sector.links}
        heading="عن القطاع"
        parent={{ label: workContent.sectors.title, href: "/work" }}
        facts={sector.tag ? [{ label: "مجال العمل", value: sector.tag }] : []}
      />
    </>
  );
}
