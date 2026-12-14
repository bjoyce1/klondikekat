import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useTransform } from "motion/react";
import { useRef } from "react";
import heroLowrider from "@/assets/hero-lowrider.png.asset.json";
import lionsDen from "@/assets/lions-den-podcast.jpg.asset.json";
import youWrongPoster from "@/assets/you-wrong-poster.jpg.asset.json";
import katAlt from "@/assets/kat-alt.jpg.asset.json";
import { featuredAlbum, newSingles, products, site } from "@/lib/site-data";
import { archiveReleases } from "@/lib/music-catalog";
import { usePlayer } from "@/lib/player";
import { formatPrice } from "@/lib/format";
import { Arrow, PlayGlyph, Sticker, container, enter, reveal, useScrollProgress } from "@/components/kk/primitives";
import { CrateDig, ListeningStation, albumTracks, singleTracks, type CaseItem } from "@/components/kk/music";
import { cn } from "@/lib/utils";

export const crateItems: CaseItem[] = [
  ...archiveReleases.map((r) => ({
    title: r.title,
    year: r.year,
    kind: r.kind,
    image: r.image,
    note: r.note,
    price: r.cdPrice,
    href: { to: "/shop/$handle" as const, params: { handle: r.shopHandle } },
  })),
  {
    title: "Diamond Dre",
    kind: "Album",
    image: products.find((p) => p.handle === "diamond-dre")?.image ?? featuredAlbum.image,
    note: "The current project: CD, full download, or seven exclusive singles one at a time.",
    href: { to: "/shop/$handle" as const, params: { handle: "diamond-dre" } },
  },
  {
    title: featuredAlbum.title,
    kind: "New album",
    image: featuredAlbum.image,
    note: featuredAlbum.note,
    badge: "Soon",
  },
];

export function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <ListeningStation id="listen" />
      <CrateDig items={crateItems} heading="The Bins" />
      <LinerNotes />
      <MerchWall />
      <BulletinBoard />
    </>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const player = usePlayer();
  const scrollYProgress = useScrollProgress(ref, ["start start", "end start"]);
  const posterY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "14%"]);
  const posterScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1, 1.06]);
  const capY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "-22%"]);
  const theReturn = singleTracks[0]!;
  const returnPlaying = player.isActive(theReturn) && (player.playing || player.pending);

  return (
    <section
      ref={ref}
      aria-labelledby="home-title"
      className="pegboard relative overflow-hidden lg:h-[calc(100svh-4rem)] lg:min-h-[40rem] lg:max-h-[62rem]"
    >
      {/* The in-store poster, pinned to the wall */}
      <div className="relative px-3 pt-3 sm:px-8 sm:pt-6 lg:absolute lg:inset-x-12 lg:top-6 lg:bottom-24 lg:p-0">
        <figure {...enter("drop")} className="relative h-full overflow-hidden bg-booth shadow-[var(--shadow-lift)]">
          <motion.img
            src={heroLowrider.url}
            alt="Klondike KAT leaning on a blue Cadillac at sunset on the Houston waterfront"
            width={1920}
            height={1111}
            fetchPriority="high"
            style={{ y: posterY, scale: posterScale }}
            className="aspect-[16/10] w-full object-cover object-[55%_0%] sm:aspect-[16/9] lg:aspect-auto lg:h-full lg:object-[50%_22%]"
          />
          <figcaption className="sr-only">Promo poster: Klondike KAT</figcaption>
        </figure>
        <span className="pin top-1 left-2 sm:top-3 sm:left-6 lg:-top-1.5 lg:-left-1.5" />
        <span className="pin top-1 right-2 sm:top-3 sm:right-6 lg:-top-1.5 lg:-right-1.5" />
      </div>

      {/* The endcap: Mob Manuscript face-out */}
      <motion.div
        style={{ y: capY }}
        className="relative z-10 mx-3 -mt-10 mb-10 sm:mx-8 sm:-mt-16 lg:absolute lg:bottom-8 lg:left-24 lg:m-0 lg:w-[min(60rem,62%)]"
      >
        <p {...enter("slap", 520)} className="header-card absolute -top-6 left-4 z-20 bg-gold text-[clamp(1.75rem,3vw,2.5rem)] text-ink display sm:left-6">
          New release
        </p>
        <div
          {...enter("up", 160)}
          className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 bg-paper p-4 pt-8 shadow-[var(--shadow-lift)] sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-7 sm:p-7 sm:pt-10 xl:grid-cols-[15rem_minmax(0,1fr)]"
        >
          <div className="relative self-center">
            <span className="jewel-case">
              <img src={featuredAlbum.image} alt="Mob Manuscript album cover" loading="eager" />
            </span>
            <Sticker className="absolute -right-3 -bottom-3 size-14 rotate-[14deg] text-sm sm:-right-5 sm:-bottom-4 sm:size-24 sm:text-xl">
              {albumTracks.length > 0 ? (
                <>
                  {albumTracks.length}
                  <br />
                  {albumTracks.length === 1 ? "track" : "tracks"}
                </>
              ) : (
                <>
                  Coming
                  <br />
                  soon
                </>
              )}
            </Sticker>
          </div>
          <div className="flex min-w-0 flex-col justify-center max-sm:contents">
            <h1 id="home-title" className="self-center text-[2.6rem] text-ink sm:text-[clamp(3.5rem,7.4vw,7.25rem)]">
              <span className="sr-only">Klondike KAT: </span>
              Mob Manuscript
            </h1>
            <p className="max-w-[34ch] text-ink-2 max-sm:col-span-2 sm:mt-3">
              {albumTracks.length > 0
                ? `The new full-length from the Lyrical Lion. ${albumTracks.length} ${albumTracks.length === 1 ? "song" : "songs"} on the wall now — the full tracklist plays on the music page.`
                : "The new full-length from the Lyrical Lion. Tracklist and audio land here first; until then, the new singles are spinning."}
            </p>
            <div className="flex flex-wrap gap-3 max-sm:col-span-2 sm:mt-5">
              <button
                type="button"
                onClick={() => player.toggle(theReturn, singleTracks)}
                className="btn btn-red min-h-13 px-5"
              >
                <PlayGlyph playing={returnPlaying} />
                {returnPlaying ? "Pause The Return" : "Play The Return"}
              </button>
              <Link to="/mob-manuscript" className="btn btn-line min-h-13 px-5 text-ink">
                The album page <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

const TICKER = [
  "New album Mob Manuscript",
  "South Park, Houston",
  "S.P.C. since 1992",
  "The Lyrical Lion",
  "Killa Klan",
  "Wreckless Klan",
  `${newSingles.length} new singles in the station`,
];

function Ticker() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const scrollYProgress = useScrollProgress(ref, ["start end", "end start"]);
  const x = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "-30%"]);
  const run = [...TICKER, ...TICKER, ...TICKER];
  return (
    <div ref={ref} aria-hidden="true" className="relative z-20 overflow-hidden border-y-2 border-ink bg-gold py-3">
      <motion.p style={{ x }} className="display flex w-max gap-8 text-[clamp(1.75rem,3.2vw,2.75rem)] whitespace-nowrap text-ink">
        {run.map((t, i) => (
          <span key={i} className="flex items-center gap-8">
            {t}
            <span className="inline-block size-3 rotate-45 bg-red" />
          </span>
        ))}
      </motion.p>
    </div>
  );
}

function LinerNotes() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const scrollYProgress = useScrollProgress(ref, ["start end", "end start"]);
  const photoY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["8%", "-8%"]);
  const yearX = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-6%", "6%"]);

  return (
    <section ref={ref} aria-labelledby="liner-title" className="relative overflow-hidden bg-gold text-ink">
      <motion.p
        aria-hidden="true"
        style={{ x: yearX }}
        className="display pointer-events-none absolute -top-[0.08em] left-0 text-[38vw] leading-[0.8] whitespace-nowrap text-ink/[0.07] select-none"
      >
        1992
      </motion.p>
      <div className={cn(container, "relative grid gap-12 py-20 md:py-28 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-center")}>
        <div>
          <h2 id="liner-title" {...reveal("up")} className="text-[clamp(3.25rem,8vw,7.5rem)]">
            Thirty years in South Park
          </h2>
          <p {...reveal("up", 120)} className="mt-6 max-w-[58ch] text-lg text-ink-2">
            Lyricist, producer and singer. Klondike KAT joined the South Park Coalition in 1992, debuted in 1993 with the Hustler EP, ran with the Killa Klan and Street Military, and worked with DJ Screw. He never stopped recording.
          </p>
          <dl {...reveal("up", 220)} className="mt-10 grid max-w-xl grid-cols-3 gap-6 border-t-2 border-ink pt-6">
            {[
              ["1992", "Joined the S.P.C."],
              ["1993", "Hustler EP"],
              ["1997", "Mobbin' Muzik Melodies"],
            ].map(([y, label]) => (
              <div key={y}>
                <dt className="display text-5xl">{y}</dt>
                <dd className="mt-2 text-sm text-ink-2">{label}</dd>
              </div>
            ))}
          </dl>
          <Link {...reveal("up", 300)} to="/bio" className="btn btn-ink mt-10">
            Read the liner notes <Arrow />
          </Link>
        </div>
        <motion.figure style={{ y: photoY }} className="relative mx-auto w-full max-w-md rotate-[1.5deg] bg-paper p-3 pb-12 shadow-[var(--shadow-lift)]">
          <img src={katAlt.url} alt="Klondike KAT in a red hat and bow tie beside a classic car" loading="lazy" className="aspect-[4/5] w-full object-cover" />
          <figcaption className="hand absolute right-4 bottom-3 left-4 text-xl text-ink">Kat, H-Town</figcaption>
          <span className="tape -top-3 left-1/2 -translate-x-1/2 rotate-[-4deg]" />
        </motion.figure>
      </div>
    </section>
  );
}

function MerchWall() {
  const merch = products.filter((p) => p.category === "Merch").slice(0, 6);
  return (
    <section aria-labelledby="merch-title" className="pegboard relative overflow-hidden py-20 md:py-28">
      <div className={container}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="merch-title" {...reveal("pin")} className="header-card bg-gold text-[clamp(2.75rem,7vw,5.5rem)] text-ink">
            Off the wall
          </h2>
          <Link to="/shop" className="btn btn-ink">
            The whole shop <Arrow />
          </Link>
        </div>
        <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {merch.map((p, i) => (
            <li key={p.handle} {...reveal("pin", i * 110)}>
              <Link
                to="/shop/$handle"
                params={{ handle: p.handle }}
                className="group relative block origin-top transition-transform duration-500 ease-[var(--ease-out-expo)] hover:rotate-[1.5deg]"
              >
                <span className="pin top-2 left-1/2 -translate-x-1/2" />
                <span className="block bg-paper p-4 pt-8 shadow-[var(--shadow-pin)] transition-shadow duration-500 group-hover:shadow-[var(--shadow-lift)]">
                  <img src={p.image} alt="" loading="lazy" className="aspect-square w-full object-cover" />
                  <span className="mt-4 flex items-end justify-between gap-4">
                    <span className="display text-[2rem] leading-[0.9] text-ink">{p.title}</span>
                    {p.comingSoon ? (
                      <span className="sticker shrink-0 rotate-[-4deg] bg-gold px-2.5 pt-1.5 pb-1 text-lg text-ink">Coming soon</span>
                    ) : (
                      <span className="sticker tabular shrink-0 rotate-[-4deg] bg-red px-2.5 pt-1.5 pb-1 text-2xl text-white">
                        {formatPrice(p.price)}
                      </span>
                    )}
                  </span>
                  {p.options && <span className="mt-2 block text-sm text-ink-3">Sizes {p.options.values.join(" · ")}</span>}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function BulletinBoard() {
  return (
    <section aria-labelledby="board-title" className="relative overflow-hidden bg-wall-2 py-20 md:py-28">
      <div className={container}>
        <h2 id="board-title" {...reveal("pin")} className="header-card bg-ink text-[clamp(2.75rem,7vw,5.5rem)] text-gold">
          On the board
        </h2>
        <ul className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <li {...reveal("pin", 0)} className="rotate-[-1.5deg]">
            <Flyer to="/podcast" pin>
              <img src={lionsDen.url} alt="" loading="lazy" className="aspect-[3/4] w-full object-cover object-top" />
              <FlyerText title="The Lion's Den" body="Kat's podcast. Music, wisdom and horsepower." cta="Tune in" />
            </Flyer>
          </li>
          <li {...reveal("pin", 120)} className="rotate-[1.2deg] lg:mt-10">
            <Flyer to="/videos" tape>
              <span className="relative block">
                <img src={youWrongPoster.url} alt="" loading="lazy" className="aspect-[3/4] w-full object-cover" />
                <span className="absolute inset-0 m-auto flex size-16 items-center justify-center rounded-full bg-red text-white shadow-[var(--shadow-pin)]">
                  <PlayGlyph playing={false} className="size-6" />
                </span>
              </span>
              <FlyerText title="You Wrong" body="The official main edit. Press play in the video room." cta="Watch" />
            </Flyer>
          </li>
          <li {...reveal("pin", 240)} className="rotate-[-0.8deg]">
            <Flyer to="/events" pin className="bg-red text-white">
              <span className="flex aspect-[3/4] flex-col justify-between p-5">
                <span className="display text-[4.5rem] leading-[0.82]">Klondike KAT live</span>
                <span className="text-sm leading-snug">No public dates posted yet. The next show goes up on the board first.</span>
              </span>
              <span className="display-wide flex items-center justify-between border-t-2 border-white/40 px-5 py-4 text-sm">
                See the board <Arrow />
              </span>
            </Flyer>
          </li>
          <li {...reveal("pin", 360)} className="rotate-[1.8deg] lg:mt-6">
            <Flyer to="/booking" tape>
              <span className="flex aspect-[3/4] flex-col p-5">
                <span className="display text-[3.75rem] leading-[0.82]">Book Kat</span>
                <span className="mt-3 text-sm text-ink-2">Shows, features, custom beats, mixing and mastering.</span>
                <span className="mt-auto grid grid-cols-5 border-t-2 border-dashed border-ink/40">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      className="hand flex h-24 items-center justify-center border-r border-dashed border-ink/30 text-[0.6875rem] whitespace-nowrap text-ink [writing-mode:vertical-rl] last:border-r-0"
                    >
                      {site.bookingEmail.split("@")[0]}
                    </span>
                  ))}
                </span>
              </span>
              <span className="display-wide flex items-center justify-between border-t-2 border-ink px-5 py-4 text-sm">
                Booking <Arrow />
              </span>
            </Flyer>
          </li>
        </ul>
      </div>
    </section>
  );
}

function Flyer({
  to,
  children,
  pin,
  tape,
  className,
}: {
  to: "/podcast" | "/videos" | "/events" | "/booking";
  children: React.ReactNode;
  pin?: boolean;
  tape?: boolean;
  className?: string;
}) {
  return (
    <Link
      to={to}
      className={cn(
        "group relative block bg-paper text-ink shadow-[var(--shadow-pin)] transition-[transform,box-shadow] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1.5 hover:rotate-[-1deg] hover:shadow-[var(--shadow-lift)]",
        className,
      )}
    >
      {pin && <span className="pin -top-1.5 left-1/2 -translate-x-1/2" />}
      {tape && <span className="tape -top-3 left-1/2 -translate-x-1/2 rotate-[3deg]" />}
      {children}
    </Link>
  );
}

function FlyerText({ title, body, cta }: { title: string; body: string; cta: string }) {
  return (
    <span className="block p-5">
      <span className="display block text-[2.5rem] leading-[0.86]">{title}</span>
      <span className="mt-2 block text-sm text-ink-2">{body}</span>
      <span className="display-wide mt-4 flex items-center justify-between border-t-2 border-ink pt-3 text-sm">
        {cta} <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </span>
  );
}
