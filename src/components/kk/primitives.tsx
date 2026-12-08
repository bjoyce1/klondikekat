import { useReducedMotion, useScroll, useSpring } from "motion/react";
import type { RefObject } from "react";
import { useEffect, type CSSProperties, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

/** React has attached to this server-rendered node (hydration reached it). */
const isHydrated = (el: Element) => Object.keys(el).some((k) => k.startsWith("__reactFiber$"));

/**
 * Watches every [data-reveal] element and marks it shown once it enters. Re-scans on route change.
 * An element is only marked after React has hydrated it (lazy route chunks can hydrate after this
 * root component), so the attribute never races hydration; after 4s it is marked regardless.
 */
export function RevealObserver() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    document.documentElement.classList.add("reveal-ready");
    const started = performance.now();
    const pending = new Set<Element>();
    let raf = 0;
    const flush = () => {
      raf = 0;
      const list = [...pending];
      pending.clear();
      list.forEach(show);
    };
    function show(el: Element) {
      if (!el.isConnected) return;
      if (isHydrated(el) || performance.now() - started > 4000) {
        el.setAttribute("data-shown", "");
        return;
      }
      pending.add(el);
      if (!raf) raf = requestAnimationFrame(flush);
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scan = () => Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-shown])"));
    if (reduce || !("IntersectionObserver" in window)) {
      scan().forEach(show);
      return () => cancelAnimationFrame(raf);
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            io.unobserve(entry.target);
            show(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    const watched = new WeakSet<Element>();
    const watch = (el: Element) => {
      if (watched.has(el)) return;
      watched.add(el);
      io.observe(el);
    };
    scan().forEach(watch);
    // Late-mounting content (filters, opened cases, lazy routes) gets picked up too.
    const mo = new MutationObserver(() => scan().forEach(watch));
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [path]);
  return null;
}

type RevealKind = "up" | "slap" | "pin" | "stamp" | "left" | "fade";
export const reveal = (kind: RevealKind = "up", delay = 0) =>
  ({ "data-reveal": kind, style: { "--d": `${delay}ms` } as CSSProperties }) as const;

/**
 * Above-the-fold entrance: same vocabulary as reveal(), but pure CSS, so it
 * plays from first paint and never waits on hydration.
 */
export const enter = (kind: RevealKind | "drop" = "up", delay = 0) =>
  ({ "data-enter": kind, style: { "--d": `${delay}ms` } as CSSProperties }) as const;

/** The gold header card: a section title slapped onto the wall. */
export function HeaderCard({
  as: Tag = "h2",
  children,
  className,
  tone = "gold",
  id,
}: {
  as?: "h1" | "h2" | "h3";
  children: ReactNode;
  className?: string;
  tone?: "gold" | "red" | "ink" | "paper";
  id?: string;
}) {
  const tones = {
    gold: "bg-gold text-ink",
    red: "bg-red text-white",
    ink: "bg-ink text-gold",
    paper: "bg-paper text-ink",
  } as const;
  return (
    <Tag
      id={id}
      {...reveal("pin")}
      className={cn("header-card w-fit text-[clamp(2.75rem,7vw,5.75rem)]", tones[tone], className)}
    >
      {children}
    </Tag>
  );
}

/** Round price-gun sticker. */
export function Sticker({
  children,
  className,
  tone = "red",
  style,
}: {
  children: ReactNode;
  className?: string;
  tone?: "red" | "gold" | "paper" | "ink";
  style?: CSSProperties;
}) {
  const tones = {
    red: "bg-red text-white",
    gold: "bg-gold text-ink",
    paper: "bg-paper text-ink",
    ink: "bg-ink text-gold",
  } as const;
  return (
    <span
      {...reveal("stamp", 250)}
      style={style}
      className={cn("sticker size-24 rounded-full text-xl sm:size-28 sm:text-2xl", tones[tone], className)}
    >
      {children}
    </span>
  );
}

/** Rectangular price tag, the kind a price gun prints. */
export function PriceTag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "sticker tabular rounded-[2px] bg-paper px-2.5 pt-1.5 pb-1 text-2xl text-ink ring-1 ring-ink/15",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Small printed shop label, for meta lines (not headings). */
export function ShopLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("display-wide text-[0.8125rem] leading-snug text-ink-3", className)}>{children}</p>
  );
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={cn("size-4 shrink-0", className)}>
      <path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2.25" strokeLinecap="square" />
    </svg>
  );
}

export function ExternalArrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={cn("size-4 shrink-0", className)}>
      <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2.25" strokeLinecap="square" />
    </svg>
  );
}

export function PlayGlyph({ playing, className }: { playing: boolean; className?: string }) {
  return playing ? (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-5", className)}>
      <rect x="6" y="5" width="4" height="14" fill="currentColor" />
      <rect x="14" y="5" width="4" height="14" fill="currentColor" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-5", className)}>
      <path d="M7 4.5v15l12.5-7.5z" fill="currentColor" />
    </svg>
  );
}

export function Eq({ paused }: { paused?: boolean }) {
  return (
    <span className="eq" data-paused={paused || undefined} aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  );
}

/** A section on the bright pegboard wall. */
export function Wall({
  children,
  className,
  id,
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("pegboard relative", className)}>
      {children}
    </section>
  );
}

export const container = "mx-auto w-full max-w-[90rem] px-4 sm:px-8 lg:px-12";

type ScrollOffset = NonNullable<NonNullable<Parameters<typeof useScroll>[0]>["offset"]>;

/**
 * Scroll progress through a critically damped spring (zeta ~1, settles in ~0.2s, no overshoot),
 * so wheel and trackpad steps glide instead of jumping. Raw progress under reduced motion.
 */
export const SCROLL_SPRING = { stiffness: 220, damping: 20, mass: 0.4, restDelta: 0.0001 } as const;
export function useScrollProgress(target: RefObject<HTMLElement | null>, offset: ScrollOffset) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset });
  const smooth = useSpring(scrollYProgress, SCROLL_SPRING);
  return reduce ? scrollYProgress : smooth;
}
