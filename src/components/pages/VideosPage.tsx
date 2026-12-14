import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { images, videoStatusLabel, videos, type VideoStatus } from "@/lib/site-data";
import { usePlayer } from "@/lib/player";
import { Arrow, PlayGlyph, container, enter, reveal, useScrollProgress } from "@/components/kk/primitives";
import { cn } from "@/lib/utils";

export function VideosPage() {
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const reduce = useReducedMotion();
  const player = usePlayer();
  const scrollYProgress = useScrollProgress(ref, ["start start", "end start"]);
  const tvScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1, 0.92]);
  const glow = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const v = videos.find((x) => x.status === "watch" && x.videoUrl) ?? videos[0]!;

  const play = () => {
    if (player.playing && player.active) player.toggle(player.active); // one thing plays at a time
    setStarted(true);
    void videoRef.current?.play();
  };

  return (
    <>
      <section ref={ref} aria-labelledby="videos-title" className="pegboard relative overflow-hidden">
        <div className={cn(container, "py-12 md:py-16")}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h1 id="videos-title" {...enter("slap", 100)} className="header-card bg-gold text-[clamp(3.5rem,9vw,8rem)] text-ink">
              Video room
            </h1>
            <p className="max-w-sm text-ink-2">
              The TV in the back of the shop. Now showing: <strong className="text-ink">{v.title}</strong>.
            </p>
          </div>

          {/* The shop TV */}
          <motion.div style={{ scale: tvScale }} className="relative mt-10 origin-top">
            <div className="rounded-[1.25rem] bg-booth p-3 shadow-[var(--shadow-lift)] sm:p-5">
              <div className="relative overflow-hidden rounded-[0.5rem] bg-black">
                <video
                  ref={videoRef}
                  src={v.videoUrl}
                  poster={v.image}
                  controls={started}
                  playsInline
                  preload="metadata"
                  onPlay={() => setStarted(true)}
                  className="aspect-video w-full bg-black object-contain"
                />
                {!started && (
                  <button
                    type="button"
                    onClick={play}
                    className="group absolute inset-0 flex items-center justify-center bg-black/20"
                    aria-label={`Play ${v.title}`}
                  >
                    <span className="flex size-24 items-center justify-center rounded-full bg-red text-white shadow-[var(--shadow-lift)] transition-transform duration-300 group-hover:scale-110 sm:size-28">
                      <PlayGlyph playing={false} className="size-9" />
                    </span>
                  </button>
                )}
                <motion.span
                  aria-hidden="true"
                  style={{ opacity: glow }}
                  className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,rgb(0_0_0/0.18)_0_1px,transparent_1px_3px)] mix-blend-multiply"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-1 text-on-booth-2">
                <span className="display-wide flex items-center gap-2 text-xs">
                  <span className={cn("size-2 rounded-full", started ? "bg-red" : "bg-on-booth-2/50")} /> {started ? "Playing" : "Standby"}
                </span>
                <span className="display-wide text-xs">Channel 01</span>
              </div>
            </div>
          </motion.div>
          <p className="mt-6 max-w-[60ch] text-ink-2">{v.description}</p>
        </div>
      </section>

      <Slate />

      <section aria-labelledby="studio-title" className="bg-gold py-20 md:py-28">
        <div className={cn(container, "grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:items-center")}>
          <div>
            <h2 id="studio-title" {...reveal("up")} className="text-[clamp(3rem,7vw,6rem)]">
              More in the can
            </h2>
            <p {...reveal("up", 100)} className="mt-5 max-w-[44ch] text-lg text-ink-2">
              The Mob Manuscript visuals are being cut one by one. Meanwhile, here's where the records get made.
            </p>
            <Link {...reveal("up", 180)} to="/music" className="btn btn-ink mt-8">
              Hear the singles <Arrow />
            </Link>
          </div>
          <div className="relative grid grid-cols-2 gap-6">
            <figure {...reveal("pin", 0)} className="rotate-[-2.5deg] bg-paper p-3 pb-10 shadow-[var(--shadow-lift)]">
              <img src={images.studioSession} alt="Klondike KAT at the board in his studio" loading="lazy" className="aspect-[4/5] w-full object-cover" />
              <figcaption className="hand mt-2 text-lg">At the board</figcaption>
            </figure>
            <figure {...reveal("pin", 140)} className="mt-14 rotate-[2deg] bg-paper p-3 pb-10 shadow-[var(--shadow-lift)]">
              <img src={images.collab} alt="Klondike KAT with collaborators in the studio" loading="lazy" className="aspect-[4/5] w-full object-cover" />
              <figcaption className="hand mt-2 text-lg">Session day</figcaption>
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}

const STATUS_TONE: Record<VideoStatus, string> = {
  watch: "bg-red text-white",
  "coming-soon": "bg-gold text-ink",
  "in-production": "bg-ink text-on-booth",
};

/** Every video that is finished but not posted, or still being made, with an honest label. */
function Slate() {
  const upcoming = videos.filter((x) => x.status !== "watch");
  if (upcoming.length === 0) return null;
  return (
    <section aria-labelledby="slate-title" className="booth py-20 md:py-28">
      <div className={container}>
        <h2 id="slate-title" {...reveal("pin")} className="header-card bg-gold text-[clamp(2.75rem,6vw,5rem)] text-ink">
          On the slate
        </h2>
        <p className="mt-6 max-w-[52ch] text-on-booth-2">
          The Mob Manuscript videos, from finished to still filming. Each one plays here the day it drops.
        </p>
        <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {upcoming.map((x, i) => (
            <li key={x.title} {...reveal("up", (i % 4) * 100)}>
              <article>
                <div className="relative aspect-video overflow-hidden bg-black">
                  <img src={x.image} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 size-full scale-110 object-cover opacity-40 blur-2xl" />
                  <img src={x.image} alt={`${x.title} artwork`} loading="lazy" className="relative mx-auto aspect-square h-full object-cover" />
                  <span className={cn("display-wide absolute top-3 left-3 px-2.5 py-1 text-[0.6875rem]", STATUS_TONE[x.status])}>
                    {videoStatusLabel[x.status]}
                  </span>
                </div>
                <h3 className="mt-4 text-[clamp(1.75rem,2.4vw,2.25rem)] leading-[0.92] text-on-booth">{x.title}</h3>
                <p className="mt-2 text-sm text-on-booth-2">{x.description}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
