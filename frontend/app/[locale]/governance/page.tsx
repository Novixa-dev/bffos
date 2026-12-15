import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";
import { JsonLd } from "../../json-ld";
import { InformationPage, type SectionContent } from "../../section-page";
import { sectionsContent } from "../../sections-content";
import { breadcrumbJsonLd, buildPageMetadata, webPageJsonLd } from "../../seo";

type Props = { params: Promise<{ locale: string }> };

function buildGovernanceContent(locale: Locale): SectionContent {
  const base = sectionsContent.governance;
  const t = getDictionary(locale).sections.governance;
  return {
    title: t.title,
    description: t.description,
    heading: t.heading,
    cards: base.cards.map((card, i) => ({
      ...card,
      title: t.cards[i].title,
      description: t.cards[i].description,
      action: card.action ? { ...card.action, label: t.cards[i].actionLabel } : undefined,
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
  const content = buildGovernanceContent(raw);
  return buildPageMetadata({
    locale: raw,
    title: content.title,
    description: content.description,
    path: "/governance",
  });
}

export default async function GovernancePage({ params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);
  const content = buildGovernanceContent(raw);

  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({ title: content.title, description: content.description, path: "/governance", locale: raw }),
          breadcrumbJsonLd([
            { name: dict.nav.home, path: "/" },
            { name: content.title, path: "/governance" },
          ], raw),
        ]}
      />
      <InformationPage content={content} locale={raw} />
    </>
  );
}
