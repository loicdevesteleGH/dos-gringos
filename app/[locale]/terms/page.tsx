import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { LegalDocument } from "@/components/legal-document";
import { defaultLocale, isLocale, type Locale } from "@/lib/content";
import { legalPages } from "@/lib/legal-content";

type PageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const page = legalPages[locale].terms;

  return {
    title: `${page.title} | Dos Gringos`,
    description: page.description,
    alternates: {
      canonical: `/${locale}/terms`
    }
  };
}

export default async function TermsEnPage({ params }: PageProps) {
  const { locale: rawLocale } = await params;

  if (!isLocale(rawLocale)) {
    notFound();
  }

  if (rawLocale === "nl") {
    redirect("/nl/voorwaarden");
  }

  return <LegalDocument locale={rawLocale as Locale} pageKey="terms" />;
}
