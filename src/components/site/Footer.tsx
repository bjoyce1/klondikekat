import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useTransform } from "motion/react";
import { useRef } from "react";
import { site, socials } from "@/lib/site-data";
import { streamingDestinations } from "@/lib/music-catalog";
import { ExternalArrow, useScrollProgress } from "@/components/kk/primitives";
import { NAV } from "./Header";

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const scrollYProgress = useScrollProgress(ref, ["start end", "end end"]);
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["55%", "0%"]);

  return (
    <footer ref={ref} className="booth relative overflow-hidden border-t-4 border-gold">
      <div className="mx-auto grid max-w-[90rem] gap-10 px-4 pt-16 pb-10 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-12">
        <div>
          <p className="display text-[2.75rem] text-gold">The Lyrical Lion</p>
          <p className="mt-3 max-w-xs text-on-booth-2">
            South Park, Houston, TX. S.P.C. since 1992. Killa Klan. Wreckless Klan.
          </p>
          <a
            href={`mailto:${site.bookingEmail}`}
            className="mt-6 inline-block break-all text-on-booth underline decoration-gold decoration-2 underline-offset-4 hover:text-gold"
          >
            {site.bookingEmail}
          </a>
          <ul aria-label="Follow Klondike KAT" className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-on-booth hover:text-gold">
                  {s.label} <span className="text-on-booth-2">{s.handle}</span> <ExternalArrow className="size-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Footer">
          <p className="display-wide text-xs text-on-booth-2">The shop</p>
          <ul className="mt-4 space-y-2">
            {[{ to: "/", label: "Home" } as const, ...NAV, { to: "/booking", label: "Booking" } as const].map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="link-draw text-on-booth hover:text-gold">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="display-wide text-xs text-on-booth-2">Listen elsewhere</p>
          <ul className="mt-4 space-y-2">
            {streamingDestinations.map((d) => (
              <li key={d.label}>
                <a href={d.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-on-booth hover:text-gold">
                  {d.label} <ExternalArrow className="size-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="display-wide text-xs text-on-booth-2">Checkout</p>
          <p className="mt-4 text-on-booth-2">
            Orders are completed on the official store at{" "}
            <a href={site.legacyStore} target="_blank" rel="noopener noreferrer" className="text-on-booth underline decoration-gold underline-offset-4 hover:text-gold">
              klondikekat.com
            </a>
            .
          </p>
        </div>
      </div>

      <div aria-hidden="true" className="relative -mb-[0.12em] select-none overflow-hidden px-2">
        <motion.p
          style={{ y }}
          className="display text-center text-[19.5vw] leading-[0.78] whitespace-nowrap text-gold"
        >
          Klondike KAT
        </motion.p>
      </div>
      <div className="relative border-t border-on-booth/15">
        <p className="mx-auto max-w-[90rem] px-4 py-4 text-xs text-on-booth-2 sm:px-8 lg:px-12">
          &copy; {new Date().getFullYear()} Klondike KAT. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
