import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { WhatWeDoPage } from "@/components/story-pages";
import { defaultLocale, isLocale, siteContent } from "@/lib/content";

type PageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const meta = siteContent[locale].whatWeDo.meta;

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: `/${locale}/wat-we-doen`,
      languages: {
        "nl-BE": "/nl/wat-we-doen",
        en: "/en/what-we-do"
      }
    }
  };
}

export default async function WhatWeDoNlPage({ params }: PageProps) {
  const { locale: rawLocale } = await params;

  if (!isLocale(rawLocale)) {
    notFound();
  }

  if (rawLocale === "en") {
    redirect("/en/what-we-do");
  }

  return <WhatWeDoPage locale="nl" />;
}
