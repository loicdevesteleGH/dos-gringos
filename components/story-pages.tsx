import Image from "next/image";

import {
  ClipReveal,
  MaskText,
  Parallax,
  Reveal,
  ScrollWords
} from "@/components/motion";
import {
  BookingSteps,
  ContactCta,
  EventsSection,
  PageHero,
  StatementBand
} from "@/components/sections";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { type Locale, siteContent } from "@/lib/content";
import { cn } from "@/lib/utils";

export function WhatWeDoPage({ locale }: { locale: Locale }) {
  const content = siteContent[locale];
  const other = siteContent[locale === "nl" ? "en" : "nl"];

  return (
    <>
      <SiteHeader
        alternateHref={other.paths.whatWeDo}
        content={content}
        locale={locale}
      />
      <main>
        <PageHero intro={content.whatWeDo.intro} title={content.whatWeDo.title} />

        <section className="section-pad bg-[#fff7e6]" id="menu">
          <div className="content-wrap">
            <MaskText
              className="text-5xl font-black leading-none tracking-normal text-[#241f19] sm:text-6xl lg:text-7xl"
              text={content.whatWeDo.menuTitle}
            />
            <div className="mt-14 grid gap-20 lg:mt-20 lg:gap-32">
              {content.dishes.items.map((dish, index) => (
                <article
                  className="grid items-center gap-8 lg:grid-cols-2 lg:gap-20"
                  key={dish.name}
                >
                  <ClipReveal
                    className={cn(
                      "relative aspect-[4/3] w-full max-w-[560px] overflow-hidden bg-[#f3e1bd]",
                      index % 2 === 1 && "lg:order-2 lg:justify-self-end"
                    )}
                  >
                    <Parallax amount={6}>
                      <Image
                        src={dish.image}
                        alt={dish.alt}
                        fill
                        className="object-cover"
                        sizes="(min-width: 1024px) 560px, 100vw"
                      />
                    </Parallax>
                  </ClipReveal>
                  <Reveal>
                    <h3 className="text-5xl font-black leading-none tracking-normal text-[#241f19] sm:text-6xl">
                      {dish.name}
                    </h3>
                    <p className="mt-5 max-w-md text-xl leading-8 text-[#675b49]">
                      {dish.text}
                    </p>
                  </Reveal>
                </article>
              ))}
            </div>
          </div>
        </section>

        <StatementBand text={content.spice} />
        <EventsSection content={content} title={content.whatWeDo.eventsTitle} />
        <BookingSteps content={content} />
        <ContactCta content={content} />
      </main>
      <SiteFooter content={content} locale={locale} />
    </>
  );
}

export function AboutPage({ locale }: { locale: Locale }) {
  const content = siteContent[locale];
  const other = siteContent[locale === "nl" ? "en" : "nl"];

  return (
    <>
      <SiteHeader
        alternateHref={other.paths.about}
        content={content}
        locale={locale}
      />
      <main>
        <PageHero intro={content.about.intro} title={content.about.title} />

        <section className="section-pad bg-[#fff7e6]">
          <div className="content-wrap grid gap-24 lg:gap-40">
            {content.about.chapters.map((chapter, index) => (
              <article
                className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20"
                key={chapter.image}
              >
                <ClipReveal
                  className={cn(
                    "relative aspect-[2/1] w-full overflow-hidden bg-[#f3e1bd]",
                    index % 2 === 1 && "lg:order-2"
                  )}
                >
                  <Parallax amount={8}>
                    <Image
                      src={chapter.image}
                      alt={chapter.alt}
                      fill
                      className="object-cover"
                      sizes="(min-width: 1024px) 55vw, 100vw"
                    />
                  </Parallax>
                </ClipReveal>
                <ScrollWords
                  className="text-3xl font-black leading-tight tracking-normal text-[#241f19] sm:text-4xl lg:text-5xl"
                  text={chapter.text}
                />
              </article>
            ))}
          </div>
        </section>

        <StatementBand text={content.about.quote} />
        <ContactCta content={content} />
      </main>
      <SiteFooter content={content} locale={locale} />
    </>
  );
}
