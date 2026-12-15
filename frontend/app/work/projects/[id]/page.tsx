import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailPage } from "../../../detail-page";
import { JsonLd } from "../../../json-ld";
import { breadcrumbJsonLd, buildPageMetadata, webPageJsonLd } from "../../../seo";
import { workContent } from "../../content";

type Props = { params: Promise<{ id: string }> };

async function findProject({ params }: Props) {
  const { id } = await params;
  const project = workContent.projects.items.find((item) => item.id === id);
  if (!project) notFound();
  return project;
}

export function generateStaticParams() {
  return workContent.projects.items.map(({ id }) => ({ id }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const project = await findProject(props);
  return buildPageMetadata({
    title: project.title,
    description: project.description,
    path: `/work/projects/${project.id}`,
    image: project.image,
  });
}

export default async function ProjectDetailPage(props: Props) {
  const project = await findProject(props);
  const path = `/work/projects/${project.id}`;

  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({ title: project.title, description: project.description, path }),
          breadcrumbJsonLd([
            { name: "الرئيسية", path: "/" },
            { name: workContent.sectors.title, path: "/work" },
            { name: project.title, path },
          ]),
        ]}
      />
      <DetailPage
        title={project.title}
        description={project.description}
        sections={project.sections}
        links={project.links}
        heading="عن المشروع"
        image={project.image}
        imageCaption="صورة توضيحية"
        parent={{ label: "أبرز المشاريع", href: "/work#projects" }}
        note={workContent.projects.figuresNote}
        facts={[
          { label: "المجال", value: project.badge },
          { label: "المستفيدون", value: <><bdi dir="ltr">{project.beneficiaryCount.toLocaleString("en-US")}</bdi> {project.beneficiaryLabel}</> },
          ...(project.progress === null ? [] : [{ label: "نسبة الإنجاز", value: <bdi dir="ltr">{project.progress}%</bdi> }]),
          ...(project.extraFact ? [{ label: "معلومات إضافية", value: project.extraFact }] : []),
        ]}
      />
    </>
  );
}
