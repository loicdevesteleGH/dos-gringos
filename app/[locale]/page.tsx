import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Mail, Phone } from "lucide-react";

import { DishScroller, ParallaxHero } from "@/components/home-story";
import { ClipReveal, MaskText, Parallax, Reveal } from "@/components/motion";
import {
  BookingSteps,
  ContactCta,
  EventsSection,
  RiseText,
  StatementBand
} from "@/components/sections";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import {
  defaultLocale,
  isLocale,
  type Locale,
  locales,
  siteContent,
  type SiteContent
} from "@/lib/content";

type PageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const content = siteContent[locale];

  return {
    title: content.meta.title,
    description: content.meta.description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        "nl-BE": "/nl",
        en: "/en"
      }
    },
    openGraph: {
      title: content.meta.title,
      description: content.meta.description,
      url: `https://dos-gringos.be/${locale}`,
      siteName: "Dos Gringos",
      locale: content.lang,
      type: "website",
      images: [
        {
          url: "/images/dos-gringos/opening.jpg",
          width: 1200,
          height: 630,
          alt: "Dos Gringos foodtruck"
        }
      ]
    }
  };
}

export default async function LocalePage({ params }: PageProps) {
  const { locale: rawLocale } = await params;

  if (!isLocale(rawLocale)) {
    notFound();
  }

  const locale = rawLocale as Locale;
  const content = siteContent[locale];

  return (
    <>
      <SiteHeader content={content} locale={locale} />
      <main>
        <Hero content={content} />
        <DishScroller
          items={content.dishes.items}
          linkHref={content.paths.whatWeDo}
          linkLabel={content.dishes.link}
          title={content.dishes.title}
        />
        <StatementBand text={content.spice} />
        <EventsSection content={content} title={content.events.title} />
        <AboutTeaser content={content} />
        <BookingSteps content={content} />
        <ContactCta content={content} />
      </main>
      <SiteFooter content={content} locale={locale} />
    </>
  );
}

function Hero({ content }: { content: SiteContent }) {
  return (
    <ParallaxHero>
      <RiseText
        className="max-w-3xl text-[2.75rem] font-black leading-[0.92] tracking-normal sm:text-6xl lg:text-8xl"
        text={content.hero.title}
      />
      <p
        className="fade-up mt-6 text-xl font-bold text-[#241f19]/80 sm:text-2xl lg:mt-8"
        style={{ "--d": "500ms" } as CSSProperties}
      >
        {content.hero.body}
      </p>
      <div
        className="fade-up mt-8 flex flex-wrap gap-3"
        style={{ "--d": "650ms" } as CSSProperties}
      >
        <Button asChild size="lg">
          <a href={content.contact.emailHref}>
            <Mail aria-hidden="true" className="h-5 w-5" />
            {content.hero.primary}
          </a>
        </Button>
        <Button asChild size="lg" variant="secondary">
          <a href={content.contact.phoneHref}>
            <Phone aria-hidden="true" className="h-5 w-5" />
            {content.hero.secondary}
          </a>
        </Button>
      </div>
    </ParallaxHero>
  );
}

function AboutTeaser({ content }: { content: SiteContent }) {
  return (
    <section className="section-pad bg-[#fff7e6]" id="story">
      <div className="content-wrap grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <ClipReveal className="relative aspect-[2/1] w-full overflow-hidden bg-[#f3e1bd]">
          <Parallax amount={8}>
            <Image
              src="/images/dos-gringos/team.jpg"
              alt={content.about.chapters[1].alt}
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 55vw, 100vw"
            />
          </Parallax>
        </ClipReveal>
        <div>
          <MaskText
            className="text-5xl font-black leading-none tracking-normal text-[#241f19] sm:text-6xl lg:text-7xl"
            text={content.aboutTeaser.title}
          />
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-md text-xl leading-8 text-[#675b49]">
              {content.aboutTeaser.body}
            </p>
            <Link
              className="group mt-8 inline-flex items-center gap-2 font-black text-[#241f19] underline decoration-[#f4c350] decoration-4 underline-offset-8 transition hover:text-[#b23722]"
              href={content.paths.about}
            >
              {content.aboutTeaser.link}
              <ArrowRight
                aria-hidden="true"
                className="h-5 w-5 transition group-hover:translate-x-1"
              />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
