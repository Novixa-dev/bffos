import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";
import { JsonLd } from "../../json-ld";
import { InformationPage, type SectionContent } from "../../section-page";
import { sectionsContent } from "../../sections-content";
import { breadcrumbJsonLd, buildPageMetadata, webPageJsonLd } from "../../seo";

type Props = { params: Promise<{ locale: string }> };

function buildAboutContent(locale: Locale): SectionContent {
  const base = sectionsContent.about;
  const t = getDictionary(locale).sections.about;
  return {
    title: t.title,
    description: t.description,
    image: base.image,
    heading: t.heading,
    cards: base.cards.map((card, i) => ({
      ...card,
      title: t.cards[i].title,
      description: t.cards[i].description,
    })),
    related: {
      ...base.related,
      title: t.related.title,
      description: t.related.description,
      label: t.related.label,
    },
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const content = buildAboutContent(raw);
  return buildPageMetadata({
    locale: raw,
    title: content.title,
    description: content.description,
    path: "/about",
    image: content.image,
  });
}

export default async function AboutPage({ params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);
  const content = buildAboutContent(raw);

  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({ title: content.title, description: content.description, path: "/about", type: "AboutPage", locale: raw }),
          breadcrumbJsonLd([
            { name: dict.nav.home, path: "/" },
            { name: content.title, path: "/about" },
          ], raw),
        ]}
      />
      <InformationPage content={content} locale={raw} />
    </>
  );
}
