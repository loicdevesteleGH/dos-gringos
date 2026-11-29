"use client";

import {
  motion,
  MotionConfig,
  type MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants
} from "motion/react";
import { useRef, type ReactNode } from "react";

import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;
const inView = { once: true, margin: "0px 0px -12% 0px" } as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function Reveal({
  children,
  className,
  delay = 0
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inView}
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

const maskParent: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.06 } }
};

const maskWord: Variants = {
  hidden: { y: "110%" },
  shown: { y: "0%", transition: { duration: 0.9, ease } }
};

const maskTags = { h1: motion.h1, h2: motion.h2, p: motion.p };

/** Heading whose words slide up from behind a mask when it enters the viewport. */
export function MaskText({
  text,
  className,
  as = "h2"
}: {
  text: string;
  className?: string;
  as?: keyof typeof maskTags;
}) {
  const Tag = maskTags[as];
  const words = text.split(" ");

  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={inView}
      variants={maskParent}
    >
      {words.map((word, index) => (
        <span key={`${word}-${index}`}>
          <span className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-bottom">
            <motion.span className="inline-block" variants={maskWord}>
              {word}
            </motion.span>
          </span>
          {index < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}

/** Text that lights up word by word as it scrolls through the viewport. */
export function ScrollWords({
  text,
  className
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "start 0.3"]
  });
  const words = text.split(" ");

  if (reduce) {
    return (
      <p className={className} ref={ref}>
        {text}
      </p>
    );
  }

  return (
    <p className={className} ref={ref}>
      {words.map((word, index) => (
        <ScrollWord
          key={`${word}-${index}`}
          progress={scrollYProgress}
          range={[index / words.length, (index + 1) / words.length]}
          last={index === words.length - 1}
        >
          {word}
        </ScrollWord>
      ))}
    </p>
  );
}

function ScrollWord({
  children,
  progress,
  range,
  last
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  last: boolean;
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);

  return (
    <>
      <motion.span style={{ opacity }}>{children}</motion.span>
      {last ? null : " "}
    </>
  );
}

/** A single line that brightens and settles into place as it passes the middle of the screen. */
export function ScrollHighlight({
  children,
  className
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "start 0.5"]
  });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.18, 1]);
  const x = useTransform(scrollYProgress, [0, 1], [-32, 0]);

  return (
    <motion.li
      className={className}
      ref={ref}
      style={reduce ? undefined : { opacity, x }}
    >
      {children}
    </motion.li>
  );
}

/** Wipes an image open from its center when it enters the viewport. */
export function ClipReveal({
  children,
  className
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { clipPath: "inset(16% 16% 16% 16%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={inView}
      transition={{ duration: 1.1, ease }}
    >
      {children}
    </motion.div>
  );
}

/** Moves its content slower than the page scroll. Wrap an image inside an overflow-hidden frame. */
export function Parallax({
  children,
  className,
  amount = 10
}: {
  children: ReactNode;
  className?: string;
  amount?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);

  return (
    <div className={cn("relative h-full w-full", className)} ref={ref}>
      <motion.div
        className="absolute inset-[-12%]"
        style={reduce ? undefined : { y }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/** Vertical line that draws itself as its container scrolls past. */
export function DrawLine({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.6"]
  });

  return (
    <div className={className} ref={ref} aria-hidden="true">
      <motion.div
        className="h-full w-full origin-top bg-current"
        style={reduce ? undefined : { scaleY: scrollYProgress }}
      />
    </div>
  );
}
