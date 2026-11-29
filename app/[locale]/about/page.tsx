import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { AboutPage } from "@/components/story-pages";
import { defaultLocale, isLocale, siteContent } from "@/lib/content";

type PageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const meta = siteContent[locale].about.meta;

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: `/${locale}/about`,
      languages: {
        "nl-BE": "/nl/over-ons",
        en: "/en/about"
      }
    }
  };
}

export default async function AboutEnPage({ params }: PageProps) {
  const { locale: rawLocale } = await params;

  if (!isLocale(rawLocale)) {
    notFound();
  }

  if (rawLocale === "nl") {
    redirect("/nl/over-ons");
  }

  return <AboutPage locale="en" />;
}
