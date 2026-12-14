import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useTransform } from "motion/react";
import { useRef } from "react";
import heroPortrait from "@/assets/hero-portrait.jpg.asset.json";
import { affiliations, bio, images, releases, featuredAlbum } from "@/lib/site-data";
import { Arrow, container, reveal, useScrollProgress } from "@/components/kk/primitives";
import { cn } from "@/lib/utils";

const guests = [
  "Pharoah", "Icey Hott", "Lil' Flea", "Burton Boyz", "Fakkulty", "K-Rino", "Dope-E", "Point Blank",
  "Ganksta NIP", "Ice Lord", "PSK-13", "A.C. Chill", "Blunt", "Jam", "Big 20", "Felony",
];

/** The confirmed run, in order. The last entry is the current album and links to its page. */
const timeline = [
  { year: "1992", what: "Joins the South Park Coalition" },
  { year: "1993", what: "Hustler EP" },
  { year: "1997", what: "Mobbin' Muzik Melodies on Beatbox Records" },
  { year: "1999", what: "Biography Of A Made Man" },
  { year: "2004", what: "Eating Off the Streets Vol. 1" },
  { year: "2005", what: "Eating Off the Streets Vol. 2" },
  { year: "2008", what: "Grand Theft Hustlin' / Vol. 3" },
  { year: "Then", what: "The Diamond Dre project" },
  { year: featuredAlbum.year, what: `${featuredAlbum.title}, the new album` },
];

export function BioPage() {
  return (
    <>
      <Booklet />
      <Notes />
      <Timeline />
      <Credits />
    </>
  );
}

/** The CD booklet: the cover swings open on its hinge as you scroll. */
function Booklet() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const scrollYProgress = useScrollProgress(ref, ["start start", "end start"]);
  const open = useTransform(scrollYProgress, [0, 0.7], reduce ? [0, 0] : [0, -150]);
  const shade = useTransform(scrollYProgress, [0, 0.7], [0, 0.35]);

  return (
    <section ref={ref} aria-labelledby="bio-title" className="pegboard relative overflow-hidden">
      <div className={cn(container, "grid min-h-[calc(100svh-4rem)] items-center gap-12 py-14 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-20")}>
        <div>
          <h1 id="bio-title" className="text-[clamp(4.5rem,10vw,9rem)]">
            The history <span className="text-red">&amp;</span> mystery
          </h1>
          <p className="mt-6 max-w-[56ch] text-lg text-ink-2">{bio.intro}</p>
          <a href="#notes" className="btn btn-ink mt-8">
            Read the liner notes <Arrow className="rotate-90" />
          </a>
        </div>
        <div className="relative mx-auto w-full max-w-md [perspective:1600px]">
          {/* inside page */}
          <div className="absolute inset-0 flex flex-col justify-between bg-paper p-8 shadow-[var(--shadow-lift)]">
            <p className="hand text-3xl leading-tight text-ink">
              A genuine lyricist, a marvelous producer and an excellent singer.
            </p>
            <p className="display-wide text-xs text-ink-3">From the official bio</p>
          </div>
          {/* cover */}
          <motion.div style={{ rotateY: open }} className="relative origin-left [backface-visibility:hidden] [transform-style:preserve-3d]">
            <img
              src={heroPortrait.url}
              alt="Klondike KAT on stage with a microphone"
              className="aspect-[5/6] w-full object-cover shadow-[var(--shadow-lift)]"
            />
            <motion.span style={{ opacity: shade }} className="absolute inset-0 bg-black" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Notes() {
  return (
    <section id="notes" aria-label="Liner notes" className="bg-paper py-20 md:py-28">
      <div className={cn(container, "grid gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]")}>
        <div className="max-w-[68ch]">
          {bio.paragraphs.map((p, i) => (
            <p
              key={p.slice(0, 32)}
              {...reveal("up", 0)}
              className={cn(
                "mb-6 text-lg leading-[1.75] text-ink-2",
                i === 0 && "first-letter:float-left first-letter:mr-3 first-letter:font-[900] first-letter:text-[5.5rem] first-letter:leading-[0.8] first-letter:text-red first-letter:[font-stretch:62%]",
              )}
            >
              {p}
            </p>
          ))}
          <blockquote {...reveal("up")} className="mt-12 bg-gold p-8 text-ink">
            <p className="display text-[clamp(2rem,3.6vw,3rem)] leading-[0.95]">{bio.closing}</p>
          </blockquote>
        </div>
        <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
          <figure {...reveal("pin")} className="rotate-[2deg] bg-wall p-3 pb-10 shadow-[var(--shadow-lift)]">
            <img src={images.studioSession} alt="Klondike KAT in the studio" loading="lazy" className="aspect-[4/3] w-full object-cover" />
            <figcaption className="hand mt-2 text-lg">In the studio</figcaption>
          </figure>
          <figure {...reveal("pin", 120)} className="rotate-[-2deg] bg-wall p-3 pb-10 shadow-[var(--shadow-lift)]">
            <img src={images.katAlt} alt="Klondike KAT in a red hat beside a classic car" loading="lazy" className="aspect-[4/5] w-full object-cover" />
            <figcaption className="hand mt-2 text-lg">Sunday best</figcaption>
          </figure>
        </aside>
      </div>
    </section>
  );
}

function Timeline() {
  return (
    <section aria-labelledby="tl-title" className="booth overflow-hidden py-20 md:py-28">
      <div className={container}>
        <h2 id="tl-title" {...reveal("pin")} className="header-card bg-gold text-[clamp(2.75rem,6vw,5rem)] text-ink">
          The run
        </h2>
        <ol className="mt-14 grid gap-px bg-on-booth/15 sm:grid-cols-2 lg:grid-cols-3">
          {timeline.map((t, i) => {
            const latest = i === timeline.length - 1;
            return (
              <li key={t.what} {...reveal("up", (i % 3) * 100)} className="bg-booth p-6 pt-8">
                <p className={cn("display text-[clamp(4rem,7vw,6rem)]", latest ? "text-red-on-booth" : "text-gold")}>{t.year}</p>
                {latest ? (
                  <Link to="/mob-manuscript" className="mt-3 inline-flex items-center gap-2 text-on-booth underline decoration-gold decoration-2 underline-offset-4 hover:text-gold">
                    {t.what} <Arrow className="size-3.5" />
                  </Link>
                ) : (
                  <p className="mt-3 text-on-booth">{t.what}</p>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function Credits() {
  return (
    <section aria-labelledby="credits-title" className="pegboard overflow-x-clip py-20 md:py-28">
      <div className={cn(container, "grid gap-14 lg:grid-cols-2")}>
        <div>
          <h2 id="credits-title" className="text-[clamp(2.75rem,5vw,4rem)]">
            Crews
          </h2>
          <ul className="mt-8 flex flex-wrap gap-3">
            {affiliations.map((a, i) => (
              <li
                key={a}
                {...reveal("stamp", i * 60)}
                className={cn("sticker max-w-full rounded-[2px] px-4 pt-2 pb-1.5 text-xl whitespace-normal sm:text-2xl", i % 3 === 0 ? "bg-ink text-gold" : i % 3 === 1 ? "bg-gold text-ink" : "bg-red text-white")}
                style={{ rotate: `${(i % 2 ? 1 : -1) * (1 + (i % 3))}deg` }}
              >
                {a}
              </li>
            ))}
          </ul>
          <h2 className="mt-16 text-[clamp(2.75rem,5vw,4rem)]">Guest appearances</h2>
          <p className="mt-2 text-ink-3">On Mobbin' Muzik Melodies</p>
          <p className="display mt-6 text-[clamp(1.75rem,2.6vw,2.25rem)] leading-[1.05] text-ink">
            {guests.join(" · ")}
          </p>
        </div>
        <div>
          <h2 className="text-[clamp(2.75rem,5vw,4rem)]">Discography</h2>
          <ul className="mt-8 border-t-2 border-ink">
            {releases.map((r) => (
              <li key={r.title} className="border-b border-rule">
                <Link to="/shop/$handle" params={{ handle: r.shopHandle }} className="group flex items-center justify-between gap-4 py-4 hover:text-red">
                  <span className="display text-[2rem]">{r.title}</span>
                  <span className="display-wide flex items-center gap-2 text-xs text-ink-3 group-hover:text-red">
                    {r.year ?? r.kind} <Arrow className="size-3.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/music" className="btn btn-ink mt-8">
            Hear it all <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
