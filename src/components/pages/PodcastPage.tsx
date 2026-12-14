import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useTransform } from "motion/react";
import { useRef } from "react";
import lionsDen from "@/assets/lions-den-podcast.jpg.asset.json";
import { crew, pillars, transmissions } from "@/components/podcast/content";
import { usePlayer, type Track } from "@/lib/player";
import { Arrow, Eq, PlayGlyph, container, reveal, useScrollProgress } from "@/components/kk/primitives";
import { cn } from "@/lib/utils";

const preview: Track = {
  title: "The Lion's Den: preview",
  image: lionsDen.url,
  audioUrl: "/audio/lions-den-preview.mp3",
  credit: "The Lion's Den Podcast",
};

export function PodcastPage() {
  return (
    <>
      <Hero />
      <Crew />
      <Pillars />
      <Transmissions />
      <Close />
    </>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const player = usePlayer();
  const on = player.isActive(preview) && (player.playing || player.pending);
  const scrollYProgress = useScrollProgress(ref, ["start start", "end start"]);
  const posterY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "10%"]);
  const posterR = useTransform(scrollYProgress, [0, 1], reduce ? [-2, -2] : [-2, 2]);

  return (
    <section ref={ref} aria-labelledby="pod-title" className="pegboard relative overflow-hidden">
      <div className={cn(container, "grid min-h-[calc(100svh-4rem)] items-center gap-12 py-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20")}>
        <motion.figure style={{ y: posterY, rotate: posterR }} className="relative mx-auto w-full max-w-[26rem] bg-paper p-3 shadow-[var(--shadow-lift)] lg:order-2">
          <span className="pin -top-1 left-1/2 -translate-x-1/2" />
          <img src={lionsDen.url} alt="The Lion's Den Podcast poster: a roaring lion, a vintage microphone and a muscle car" className="w-full" width={1179} height={1798} />
        </motion.figure>
        <div className="lg:order-1">
          {/* The ON AIR light box: lit while the preview plays */}
          <p
            aria-live="polite"
            className={cn(
              "display inline-flex items-center gap-3 border-4 px-4 pt-2 pb-1 text-[2rem] transition-[background-color,color,box-shadow] duration-300",
              on ? "border-red bg-red text-white shadow-[0_10px_30px_-8px_rgb(215_38_30/0.7)]" : "border-ink/30 bg-paper text-ink/45",
            )}
          >
            {on && <Eq />}
            On air
          </p>
          <h1 id="pod-title" className="mt-8 text-[clamp(4.25rem,10vw,9.5rem)]">
            The Lion's Den
          </h1>
          <p className="display mt-3 text-[clamp(1.75rem,3vw,2.5rem)] text-red">Music. Wisdom. Horsepower.</p>
          <p className="mt-5 max-w-[46ch] text-lg text-ink-2">
            Kat's podcast: the stories behind three decades of Houston records, hard-earned lessons on staying independent, and the cars that keep the city moving. The first episode is being tuned now.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={() => player.toggle(preview)} className="btn btn-red min-h-14 px-6 text-base">
              <PlayGlyph playing={on} />
              {on ? "Pause the preview" : "Play the preview"}
            </button>
            <a href="#episodes" className="btn btn-line min-h-14 text-ink">
              Episodes <Arrow className="rotate-90" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Crew() {
  return (
    <section aria-labelledby="crew-title" className="booth py-16 md:py-20">
      <div className={cn(container, "flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between")}>
        <h2 id="crew-title" {...reveal("pin")} className="header-card shrink-0 bg-gold text-[clamp(2.5rem,5vw,4rem)] text-ink">
          In the den
        </h2>
        <ul className="grid gap-px bg-on-booth/15 sm:grid-cols-3 lg:min-w-[40rem]">
          {crew.map((m, i) => (
            <li key={m.name} {...reveal("up", i * 100)} className="bg-booth px-6 py-5">
              {m.role && <p className="display-wide text-xs text-gold">{m.role}</p>}
              <p className={cn("display text-[clamp(1.75rem,2.6vw,2.25rem)] leading-[0.95] text-on-booth", m.role && "mt-2")}>{m.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Pillars() {
  const tones = ["booth", "bg-gold text-ink", "bg-red text-white"];
  return (
    <section aria-label="What the show covers">
      {pillars.map((p, i) => (
        <Band key={p.title} title={p.title} copy={p.copy} className={tones[i] ?? "booth"} dir={i % 2 ? 1 : -1} />
      ))}
    </section>
  );
}

function Band({ title, copy, className, dir }: { title: string; copy: string; className: string; dir: 1 | -1 }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const scrollYProgress = useScrollProgress(ref, ["start end", "end start"]);
  const x = useTransform(scrollYProgress, [0, 1], reduce ? ["-10%", "-10%"] : dir > 0 ? ["-30%", "0%"] : ["0%", "-30%"]);
  return (
    <div ref={ref} className={cn("relative overflow-hidden border-b-2 border-ink py-14 md:py-20", className)}>
      <motion.p aria-hidden="true" style={{ x }} className="display text-[clamp(7rem,22vw,20rem)] leading-[0.8] whitespace-nowrap opacity-95">
        {title} · {title} · {title} · {title}
      </motion.p>
      <div className={cn(container, "mt-8 flex flex-col gap-3 md:flex-row md:items-baseline md:justify-between")}>
        <h2 className="text-[clamp(2.5rem,4vw,3.5rem)]">{title}</h2>
        <p className="max-w-[46ch] text-lg">{copy}</p>
      </div>
    </div>
  );
}

function Transmissions() {
  return (
    <section id="episodes" aria-labelledby="eps-title" className="pegboard scroll-mt-20 py-20 md:py-28">
      <div className={container}>
        <h2 id="eps-title" {...reveal("pin")} className="header-card bg-gold text-[clamp(2.75rem,6vw,5rem)] text-ink">
          On the shelf
        </h2>
        <p className="mt-6 max-w-lg text-ink-2">Episodes line up here as they're recorded. Nothing is out yet; these are what's in the works.</p>
        <ol className="mt-12 grid gap-5">
          {transmissions.map((t, i) => (
            <li key={t.number} {...reveal("left", i * 120)}>
              {/* a tape spine on the shelf */}
              <div className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-stretch bg-paper shadow-[var(--shadow-pin)] sm:grid-cols-[6rem_minmax(0,1fr)_auto]">
                <span className="display flex items-center justify-center bg-ink text-[2.25rem] text-gold">{t.number}</span>
                <span className="p-5">
                  <span className="display block text-[clamp(2rem,3.6vw,3rem)]">{t.title}</span>
                  <span className="mt-1 block text-ink-2">{t.copy}</span>
                </span>
                <span className="col-span-2 flex items-center border-t-2 border-dashed border-ink/25 p-4 sm:col-span-1 sm:border-t-0 sm:border-l-2">
                  <span className={cn("sticker rotate-[-4deg] rounded-[2px] px-3 pt-1.5 pb-1 text-lg", i === 0 ? "bg-red text-white" : "bg-gold text-ink")}>
                    {t.label}
                  </span>
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Close() {
  return (
    <section className="booth py-20 md:py-24">
      <div className={cn(container, "flex flex-col gap-8 md:flex-row md:items-end md:justify-between")}>
        <h2 className="max-w-3xl text-[clamp(3rem,7vw,6rem)] text-on-booth">
          While the den gets ready, <span className="text-gold">the station's open</span>
        </h2>
        <Link to="/music" hash="listen" className="btn btn-gold shrink-0">
          Hear the new singles <Arrow />
        </Link>
      </div>
    </section>
  );
}
