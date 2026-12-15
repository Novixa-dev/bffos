import { notFound } from "next/navigation";
import { DetailPage } from "../../../detail-page";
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

export async function generateMetadata(props: Props) {
  const { title, description } = await findSector(props);
  return { title, description };
}

export default async function SectorDetailPage(props: Props) {
  const sector = await findSector(props);

  return (
    <DetailPage
      title={sector.title}
      description={sector.description}
      sections={sector.sections}
      links={sector.links}
      heading="عن القطاع"
      parent={{ label: workContent.sectors.title, href: "/work" }}
      facts={sector.tag ? [{ label: "مجال العمل", value: sector.tag }] : []}
    />
  );
}
