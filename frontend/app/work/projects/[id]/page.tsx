import { notFound } from "next/navigation";
import { DetailPage } from "../../../detail-page";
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

export async function generateMetadata(props: Props) {
  const { title, description } = await findProject(props);
  return { title, description };
}

export default async function ProjectDetailPage(props: Props) {
  const project = await findProject(props);

  return (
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
  );
}
