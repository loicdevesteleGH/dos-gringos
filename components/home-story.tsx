"use client";

import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform
} from "motion/react";
import { ArrowRight } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";

import { MaskText } from "@/components/motion";
import { cn } from "@/lib/utils";

/**
 * Full-screen turquoise hero with the logo large beside the copy.
 * On scroll the logo drifts and grows while the copy fades up and away.
 */
export function ParallaxHero({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  const logoY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const logoScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const copyY = useTransform(scrollYProgress, [0, 0.8], ["0%", "-24%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      className="relative isolate flex min-h-[100dvh] items-center overflow-hidden bg-[#669999] px-4 pb-14 pt-24 text-[#241f19] sm:px-6 lg:px-10 lg:pb-16 lg:pt-28"
      ref={ref}
    >
      <div className="content-wrap grid items-center gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <motion.div
          className="mx-auto w-[min(78vw,22rem)] lg:order-2 lg:w-full lg:max-w-[560px]"
          style={reduce ? undefined : { y: logoY, scale: logoScale }}
        >
          <Image
            src="/images/dos-gringos/logo-mark.png"
            alt="Dos Gringos"
            width={1132}
            height={757}
            className="logo-in h-auto w-full"
            priority
            sizes="(min-width: 1024px) 560px, 78vw"
          />
        </motion.div>
        <motion.div
          className="lg:order-1"
          style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}

type Dish = {
  name: string;
  image: string;
  alt: string;
  short: string;
};

/**
 * Pinned menu: the section sticks to the screen while the page scrolls,
 * and each quarter of the scroll brings the next dish forward.
 */
export function DishScroller({
  title,
  items,
  linkLabel,
  linkHref
}: {
  title: string;
  items: Dish[];
  linkLabel: string;
  linkHref: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"]
  });
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setActive(Math.min(items.length - 1, Math.max(0, Math.floor(value * items.length))));
  });

  return (
    <section className="relative h-[320dvh] bg-[#fff7e6]" id="menu" ref={ref}>
      <div className="sticky top-0 flex h-[100dvh] items-center overflow-hidden px-4 pt-20 sm:px-6 lg:px-10 lg:pt-0">
        <div className="content-wrap grid items-center gap-6 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div className="lg:order-2">
            <div className="relative mx-auto aspect-[4/3] max-h-[34dvh] w-auto overflow-hidden bg-[#f3e1bd] lg:max-h-none lg:w-full lg:max-w-[520px]">
              {items.map((dish, index) => (
                <motion.div
                  aria-hidden={index !== active}
                  className="absolute inset-0"
                  initial={false}
                  animate={{
                    clipPath: index <= active ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
                    scale: index === active ? 1 : 1.08
                  }}
                  key={dish.name}
                  transition={{ duration: reduce ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Image
                    src={dish.image}
                    alt={dish.alt}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 520px, 90vw"
                  />
                </motion.div>
              ))}
            </div>
            <div className="mx-auto mt-4 h-0.5 w-full max-w-[520px] bg-[#241f19]/10">
              <motion.div
                className="h-full origin-left bg-[#b23722]"
                style={{ scaleX: scrollYProgress }}
              />
            </div>
          </div>

          <div className="lg:order-1">
            <MaskText
              className="text-4xl font-black leading-none tracking-normal text-[#241f19] sm:text-5xl lg:text-6xl"
              text={title}
            />
            <ol className="mt-6 grid gap-1 lg:mt-10">
              {items.map((dish, index) => (
                <li
                  className={cn(
                    "text-3xl font-black leading-tight tracking-normal transition-colors duration-500 sm:text-4xl lg:text-5xl",
                    index === active ? "text-[#b23722]" : "text-[#241f19]/20"
                  )}
                  key={dish.name}
                >
                  {dish.name}
                </li>
              ))}
            </ol>
            <p
              className="mt-5 min-h-[1.75rem] text-lg font-bold text-[#675b49] lg:mt-8 lg:text-xl"
              key={active}
            >
              <motion.span
                className="inline-block"
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                {items[active].short}
              </motion.span>
            </p>
            <Link
              className="group mt-6 inline-flex items-center gap-2 font-black text-[#241f19] underline decoration-[#f4c350] decoration-4 underline-offset-8 transition hover:text-[#b23722] lg:mt-10"
              href={linkHref}
            >
              {linkLabel}
              <ArrowRight
                aria-hidden="true"
                className="h-5 w-5 transition group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
