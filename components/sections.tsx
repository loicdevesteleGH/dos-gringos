import type { CSSProperties } from "react";
import { Mail, Phone } from "lucide-react";

import {
  DrawLine,
  MaskText,
  Reveal,
  ScrollHighlight,
  ScrollWords
} from "@/components/motion";
import { Button } from "@/components/ui/button";
import type { SiteContent } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Words rise from behind a mask on first paint. Pure CSS, so the hero
 * headline paints without waiting for JavaScript.
 */
export function RiseText({
  text,
  className,
  as: Tag = "h1"
}: {
  text: string;
  className?: string;
  as?: "h1" | "p";
}) {
  const words = text.split(" ");

  return (
    <Tag className={className}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`}>
          <span className="rise">
            <span style={{ "--i": index } as CSSProperties}>{word}</span>
          </span>
          {index < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}

export function PageHero({ title, intro }: { title: string; intro: string }) {
  return (
    <section className="flex min-h-[78dvh] items-end bg-[#669999] px-4 pb-16 pt-36 text-[#241f19] sm:px-6 lg:px-10 lg:pb-24">
      <div className="content-wrap">
        <RiseText
          className="max-w-5xl text-6xl font-black leading-[0.9] tracking-normal sm:text-7xl lg:text-9xl"
          text={title}
        />
        <p
          className="fade-up mt-8 max-w-xl text-xl leading-8 text-[#241f19]/80 sm:text-2xl sm:leading-9"
          style={{ "--d": "450ms" } as CSSProperties}
        >
          {intro}
        </p>
      </div>
    </section>
  );
}

export function StatementBand({
  text,
  className
}: {
  text: string;
  className?: string;
}) {
  return (
    <section className={cn("bg-[#f4c350] px-4 py-32 sm:px-6 lg:px-10 lg:py-48", className)}>
      <div className="content-wrap">
        <ScrollWords
          className="max-w-6xl text-6xl font-black leading-[0.95] tracking-normal text-[#241f19] sm:text-7xl lg:text-[8.5rem]"
          text={text}
        />
      </div>
    </section>
  );
}

export function EventsSection({
  title,
  content
}: {
  title: string;
  content: SiteContent;
}) {
  return (
    <section className="section-pad bg-[#2f5f48] text-[#fff7e6]" id="events">
      <div className="content-wrap">
        <MaskText
          className="text-4xl font-black leading-none tracking-normal text-[#f4c350] sm:text-5xl lg:text-6xl"
          text={title}
        />
        <ul className="mt-10 grid gap-1 lg:mt-14">
          {content.events.items.map((event) => (
            <ScrollHighlight
              className="text-[2.6rem] font-black leading-[1.05] tracking-normal sm:text-7xl lg:text-8xl"
              key={event}
            >
              {event}
            </ScrollHighlight>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function BookingSteps({ content }: { content: SiteContent }) {
  return (
    <section className="section-pad bg-[#f3e1bd]" id="booking">
      <div className="content-wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-36 lg:self-start">
          <MaskText
            className="text-5xl font-black leading-none tracking-normal text-[#241f19] sm:text-6xl lg:text-7xl"
            text={content.process.title}
          />
        </div>
        <div className="relative">
          <DrawLine className="absolute bottom-6 left-[1.1rem] top-6 w-0.5 text-[#b23722] sm:left-[1.35rem]" />
          <ol className="grid gap-14 lg:gap-20">
            {content.process.steps.map((step, index) => (
              <li className="relative pl-16 sm:pl-20" key={step.title}>
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 flex h-9 w-9 items-center justify-center rounded-full bg-[#b23722] text-base font-black text-[#fff7e6] sm:h-11 sm:w-11 sm:text-lg"
                >
                  {index + 1}
                </span>
                <Reveal>
                  <h3 className="text-3xl font-black leading-none tracking-normal text-[#241f19] sm:text-4xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-lg leading-7 text-[#675b49]">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function ContactCta({ content }: { content: SiteContent }) {
  return (
    <section
      className="bg-[#241f19] px-4 pb-16 pt-20 text-[#fff7e6] sm:px-6 lg:px-10 lg:pb-24 lg:pt-28"
      id="contact"
    >
      <div className="content-wrap">
        <MaskText
          className="max-w-5xl text-5xl font-black leading-[0.95] tracking-normal sm:text-7xl lg:text-8xl"
          text={content.cta.title}
        />
        <Reveal className="mt-8 max-w-xl" delay={0.2}>
          <p className="text-xl leading-8 text-[#fff7e6]/[0.76]">{content.cta.body}</p>
        </Reveal>
        <Reveal className="mt-10 flex flex-wrap gap-3" delay={0.3}>
          <Button asChild size="lg">
            <a href={content.contact.emailHref}>
              <Mail aria-hidden="true" className="h-5 w-5" />
              {content.cta.primary}
            </a>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <a href={content.contact.phoneHref}>
              <Phone aria-hidden="true" className="h-5 w-5" />
              {content.cta.secondary}
            </a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
