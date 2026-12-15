import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailPage } from "../../../../detail-page";
import { isLocale, LOCALES } from "../../../../i18n/config";
import { getDictionary } from "../../../../i18n/dictionaries";
import { JsonLd } from "../../../../json-ld";
import { breadcrumbJsonLd, buildPageMetadata, webPageJsonLd } from "../../../../seo";
import { workContent } from "../../../../work/content";

type Props = { params: Promise<{ locale: string; id: string }> };

async function findProject({ params }: Props) {
  const { locale: raw, id } = await params;
  if (!isLocale(raw)) notFound();
  const project = workContent.projects.items.find((item) => item.id === id);
  if (!project) notFound();
  return { locale: raw, project };
}

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    workContent.projects.items.map(({ id }) => ({ locale, id }))
  );
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { locale, project } = await findProject(props);
  const t = getDictionary(locale).work.projects[project.id];
  return buildPageMetadata({
    locale,
    title: t?.title ?? project.title,
    description: t?.description ?? project.description,
    path: `/work/projects/${project.id}`,
    image: project.image,
  });
}

export default async function ProjectDetailPage(props: Props) {
  const { locale, project } = await findProject(props);
  const dict = getDictionary(locale);
  const t = dict.work.projects[project.id];
  const title = t?.title ?? project.title;
  const description = t?.description ?? project.description;
  const path = `/work/projects/${project.id}`;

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
        sections={project.sections}
        links={project.links}
        heading={dict.detail.projectHeading}
        image={project.image}
        imageCaption={dict.detail.illustrativePhoto}
        parent={{ label: dict.detail.featuredProjects, href: "/work#projects" }}
        note={dict.work.figuresNote}
        facts={[
          { label: dict.detail.field, value: t?.badge ?? project.badge },
          {
            label: dict.detail.beneficiaries,
            value: (
              <>
                <bdi dir="ltr">{project.beneficiaryCount.toLocaleString("en-US")}</bdi>{" "}
                {t?.beneficiaryLabel ?? project.beneficiaryLabel}
              </>
            ),
          },
          ...(project.progress === null
            ? []
            : [{ label: dict.detail.completion, value: <bdi dir="ltr">{project.progress}%</bdi> }]),
          ...(project.extraFact
            ? [{ label: dict.detail.extraInfo, value: t?.extraFact ?? project.extraFact }]
            : []),
        ]}
      />
    </>
  );
}
