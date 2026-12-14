import { Link } from "@tanstack/react-router";
import { motion, useAnimationFrame, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { useId, useRef, useState } from "react";
import { featuredAlbum, newSingles, type NewSingle } from "@/lib/site-data";
import { usePlayer, type Track } from "@/lib/player";
import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/format";
import { Arrow, Eq, PlayGlyph, reveal, useScrollProgress } from "./primitives";

export const singleTracks: Track[] = newSingles.map((s: NewSingle) => ({
  title: s.title,
  image: s.image,
  audioUrl: s.audioUrl,
  credit: s.credit,
}));

/** The featured album’s songs, in order, each on the album cover. A row plays once its audio is set. */
export const albumTracks: Track[] = featuredAlbum.tracks.map((t) => ({
  title: t.title,
  image: t.image ?? featuredAlbum.image,
  audioUrl: t.audioUrl,
  credit: t.credit,
}));

/** A printed CD: the art on a disc with the hub and a sheen. Spins while its track plays. */
/** 33⅓ rpm: one turn every 1.8s. */
const DISC_SPEED = 200; // deg/s

/**
 * A disc with mass: it spins up when play starts and coasts down when it stops,
 * instead of starting or freezing instantly. Velocity eases toward its target
 * exponentially (spin-up tau 0.35s, coast-down tau 0.8s). Still under reduced motion.
 */
export function Disc({ image, spinning, className }: { image: string; spinning?: boolean; className?: string }) {
  const reduce = useReducedMotion();
  const rotate = useMotionValue(0);
  const velocity = useRef(0);
  const target = spinning && !reduce ? DISC_SPEED : 0;
  useAnimationFrame((_, delta) => {
    const v = velocity.current;
    if (target === 0 && v === 0) return;
    const dt = Math.min(delta, 64) / 1000;
    const tau = target > v ? 0.35 : 0.8;
    let next = v + (target - v) * (1 - Math.exp(-dt / tau));
    if (target === 0 && next < 1) next = 0;
    velocity.current = next;
    rotate.set((rotate.get() + next * dt) % 360);
  });
  return (
    <motion.span aria-hidden="true" className={cn("relative block aspect-square rounded-full", className)} style={{ rotate }}>
      <img src={image} alt="" className="absolute inset-0 size-full rounded-full object-cover" loading="lazy" />
      <span className="absolute inset-0 rounded-full bg-[conic-gradient(from_30deg,rgb(255_255_255/0)_0deg,rgb(255_255_255/0.28)_40deg,rgb(255_255_255/0)_90deg,rgb(255_255_255/0)_200deg,rgb(255_255_255/0.2)_240deg,rgb(255_255_255/0)_290deg)]" />
      <span className="absolute inset-[34%] rounded-full bg-[#d9d4c9] ring-[0.35rem] ring-black/10" />
      <span className="absolute inset-[45%] rounded-full bg-booth" />
    </motion.span>
  );
}

/**
 * The listening station. Every single stays on the list; the one playing is struck
 * forward in gold, its case open and the disc turning.
 */
export function ListeningStation({ tracks = singleTracks, id }: { tracks?: Track[]; id?: string }) {
  const player = usePlayer();
  const headingId = useId();
  const [focus, setFocus] = useState(0);
  const activeIndex = tracks.findIndex((t) => player.isActive(t));
  const shown = tracks[activeIndex >= 0 ? activeIndex : focus] ?? tracks[0]!;
  const shownPlaying = player.isActive(shown) && (player.playing || player.pending);
  const playable = tracks.filter((t) => t.audioUrl);

  return (
    <section id={id} aria-labelledby={headingId} className="booth relative overflow-hidden">
      <div className="mx-auto grid max-w-[90rem] gap-12 px-4 py-20 sm:px-8 md:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:px-12">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h2 id={headingId} {...reveal("pin")} className="header-card bg-gold text-[clamp(2.75rem,6vw,5rem)] text-ink">
            Listening Station
          </h2>
          <p className="mt-6 max-w-md text-on-booth-2">
            Every new single, a 60-second preview each. Hit one and keep browsing; it plays on while you move through the shop.
          </p>

          {/* case-sized box: the disc is centred on the art and slides straight out to the right */}
          <div className="relative mt-10 w-[64%] max-w-[23rem] sm:w-[80%]">
            <div
              className="absolute inset-y-[3%] right-[3%] aspect-square transition-transform duration-[850ms] ease-[var(--spring-slide)] motion-reduce:transition-none"
              style={{ transform: shownPlaying ? "translateX(46%)" : "translateX(9%)" }}
            >
              <Disc image={shown.image} spinning={shownPlaying} className="size-full" />
            </div>
            <div className="jewel relative">
              <span className="jewel-case">
                <img key={shown.image} src={shown.image} alt={`${shown.title} cover art`} loading="lazy" />
              </span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              disabled={!shown.audioUrl}
              onClick={() => player.toggle(shown, playable)}
              className="btn btn-red min-h-14 px-6 text-base disabled:cursor-not-allowed disabled:opacity-50"
            >
              <PlayGlyph playing={shownPlaying} />
              {shown.audioUrl ? (shownPlaying ? "Pause" : `Play ${shown.title}`) : "Preview coming soon"}
            </button>
            {shown.credit && <p className="text-sm text-on-booth-2">{shown.credit}</p>}
          </div>
        </div>

        <ol className="border-t border-on-booth/15" aria-label="New singles">
          {tracks.map((t, i) => {
            const isOn = player.isActive(t);
            const isPlaying = isOn && player.playing;
            return (
              <li key={t.title} className="border-b border-on-booth/15">
                <button
                  type="button"
                  disabled={!t.audioUrl}
                  onClick={() => player.toggle(t, playable)}
                  onMouseEnter={() => setFocus(i)}
                  onFocus={() => setFocus(i)}
                  aria-pressed={isOn && player.playing}
                  aria-label={t.audioUrl ? `${isPlaying ? "Pause" : "Play"} ${t.title}${t.credit ? `, ${t.credit}` : ""}` : `${t.title}, preview coming soon`}
                  className={cn(
                    "group grid w-full grid-cols-[2.25rem_minmax(0,1fr)_auto] items-center gap-x-4 py-4 text-left transition-[padding,color] duration-500 ease-[var(--ease-out-expo)] sm:grid-cols-[3rem_4rem_minmax(0,1fr)_auto]",
                    isOn ? "py-6 text-gold" : "text-on-booth hover:text-gold",
                    !t.audioUrl && "cursor-not-allowed text-on-booth-2",
                  )}
                >
                  <span className="tabular text-sm text-on-booth-2">{String(i + 1).padStart(2, "0")}</span>
                  <img
                    src={t.image}
                    alt=""
                    loading="lazy"
                    className={cn(
                      "hidden aspect-square w-16 object-cover transition-transform duration-500 ease-[var(--ease-out-expo)] sm:block",
                      isOn ? "scale-110" : "scale-90 opacity-70 group-hover:scale-100 group-hover:opacity-100",
                    )}
                  />
                  <span className="min-w-0">
                    <span
                      className={cn(
                        "display block truncate transition-[font-size] duration-500 ease-[var(--ease-out-expo)]",
                        isOn ? "text-[clamp(2.5rem,5vw,4rem)]" : "text-[clamp(1.75rem,3vw,2.5rem)]",
                      )}
                    >
                      {t.title}
                    </span>
                    {t.credit && <span className="mt-1 block truncate text-sm text-on-booth-2">{t.credit}</span>}
                  </span>
                  <span className="display-wide flex items-center gap-2 text-xs">
                    {isOn ? (
                      <span className="flex items-center gap-2 text-red-on-booth">
                        <Eq paused={!isPlaying} />
                        <span className="max-sm:sr-only">{isPlaying ? "Now playing" : "Paused"}</span>
                      </span>
                    ) : t.audioUrl ? (
                      <span className="flex items-center gap-2 text-on-booth-2 group-hover:text-gold">
                        <PlayGlyph playing={false} className="size-4" /> 0:60
                      </span>
                    ) : (
                      <span className="text-on-booth-2">Soon</span>
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/**
 * An album’s songs, numbered in order. Every row plays its own 60-second preview
 * through the shared player; a row without audio yet stays marked “Soon”.
 */
export function AlbumTrackList({
  tracks,
  album,
  tone = "booth",
}: {
  tracks: Track[];
  album: string;
  tone?: "booth" | "gold";
}) {
  const player = usePlayer();
  const playable = tracks.filter((t) => t.audioUrl);
  const t =
    tone === "gold"
      ? { rule: "border-ink/25", title: "text-ink", muted: "text-ink-3", hover: "hover:text-red", on: "text-red" }
      : { rule: "border-on-booth/15", title: "text-on-booth", muted: "text-on-booth-2", hover: "hover:text-gold", on: "text-gold" };

  return (
    <ol className={cn("border-t-2", t.rule)} aria-label={`${album} tracklist`}>
      {tracks.map((track, i) => {
        const isOn = player.isActive(track);
        const isPlaying = isOn && player.playing;
        return (
          <li key={track.title} className={cn("border-b-2", t.rule)}>
            <button
              type="button"
              disabled={!track.audioUrl}
              onClick={() => player.toggle(track, playable)}
              aria-pressed={isOn && player.playing}
              aria-label={
                track.audioUrl
                  ? `${isPlaying ? "Pause" : "Play"} ${track.title}${track.credit ? `, ${track.credit}` : ""}`
                  : `${track.title}, audio coming soon`
              }
              className={cn(
                "group grid w-full grid-cols-[2.25rem_minmax(0,1fr)_auto] items-center gap-x-4 py-3.5 text-left transition-colors duration-300",
                track.audioUrl ? t.hover : "cursor-not-allowed",
                isOn && t.on,
              )}
            >
              <span className={cn("tabular text-sm", t.muted)}>{String(i + 1).padStart(2, "0")}</span>
              <span className="min-w-0">
                <span className={cn("display block truncate text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[0.95]", isOn ? t.on : t.title)}>
                  {track.title}
                </span>
                {track.credit && <span className={cn("mt-1 block truncate text-xs", t.muted)}>{track.credit}</span>}
              </span>
              <span className={cn("display-wide flex items-center gap-2 text-xs", t.muted)}>
                {isOn ? (
                  <span className="flex items-center gap-2">
                    <Eq paused={!isPlaying} />
                    <span className="max-sm:sr-only">{isPlaying ? "Now playing" : "Paused"}</span>
                  </span>
                ) : track.audioUrl ? (
                  <span className="flex items-center gap-2 group-hover:opacity-80">
                    <PlayGlyph playing={false} className="size-4" /> 0:60
                  </span>
                ) : (
                  <span>Soon</span>
                )}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}

export type CaseItem = {
  title: string;
  year?: string | undefined;
  kind: string;
  image: string;
  note: string;
  price?: number | undefined;
  href?: { to: "/shop/$handle"; params: { handle: string } } | undefined;
  badge?: string | undefined;
};

/** A jewel case: the front is the summary; opening it shows the tray and the buying details. */
export function JewelCase({ item, className, priority }: { item: CaseItem; className?: string; priority?: boolean }) {
  const [open, setOpen] = useState(false);
  const panel = useId();
  return (
    <article className={cn("jewel group", className)}>
      <div className="relative">
        <div className="jewel-case !bg-booth-2">
          {/* tray */}
          <div id={panel} aria-hidden={!open} className="absolute inset-0 flex flex-col justify-between p-[9%] pl-[13%] text-on-booth">
            <div>
              <p className="display-wide text-[0.6875rem] text-gold">
                {item.kind}
                {item.year ? ` · ${item.year}` : ""}
              </p>
              <p className="mt-2 text-[0.9375rem] leading-snug text-on-booth">{item.note}</p>
            </div>
            {item.href && (
              <Link
                {...item.href}
                tabIndex={open ? 0 : -1}
                className="btn btn-gold min-h-11 w-full justify-between text-xs"
              >
                {item.price ? `CD ${formatPrice(item.price)}` : "See it in the shop"}
                <Arrow />
              </Link>
            )}
          </div>
          {/* front cover on the hinge */}
          <div
            className="absolute inset-0 z-[4] origin-left transition-transform duration-[950ms] motion-reduce:duration-0 [backface-visibility:hidden]"
            style={{
              transform: open ? "rotateY(-118deg)" : "rotateY(0deg)",
              // swings open with a little give; closes on the stiffer spring so it never passes through the case
              transitionTimingFunction: open ? "var(--spring-hinge)" : "var(--spring-slide)",
            }}
          >
            <img
              src={item.image}
              alt={`${item.title} cover`}
              loading={priority ? "eager" : "lazy"}
              className="absolute inset-y-0 right-0 left-[7%] h-full w-[93%] object-cover"
            />
            <span className="absolute inset-y-0 left-0 w-[7%] bg-booth shadow-[inset_-1px_0_0_rgb(241_239_234/0.14)]" />
          </div>
        </div>
        {item.badge && (
          <span className="sticker absolute -top-4 -right-3 z-[5] size-20 rotate-12 rounded-full bg-red text-base text-white">
            {item.badge}
          </span>
        )}
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-[clamp(1.75rem,2.4vw,2.25rem)] leading-[0.9]">{item.title}</h3>
          <p className="display-wide mt-1.5 text-xs text-ink-3">
            {item.kind}
            {item.year ? ` · ${item.year}` : ""}
          </p>
        </div>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panel}
          onClick={() => setOpen((v) => !v)}
          className="btn btn-line min-h-10 shrink-0 px-3 text-xs"
        >
          {open ? "Close" : "Open"}
          <span className="sr-only"> {item.title}</span>
        </button>
      </div>
    </article>
  );
}

/**
 * Flip through the bins: a pinned run where vertical scroll moves the cases sideways
 * and the year on the wall scrubs from 1993 to now. Phones get a native swipe row.
 */
export function CrateDig({ items, heading }: { items: CaseItem[]; heading: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const scrollYProgress = useScrollProgress(ref, ["start start", "end end"]);
  const x = useTransform(scrollYProgress, [0.05, 0.95], ["0%", `-${Math.max(0, items.length - 2.2) * 100 / items.length}%`]);
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className="pegboard relative">
      {/* Desktop: pinned horizontal dig */}
      <div ref={ref} className={cn("relative hidden lg:block", reduce ? "" : "h-[340vh]")}>
        <div className={cn("flex h-[100svh] flex-col overflow-hidden", !reduce && "sticky top-16 h-[calc(100svh-4rem)]")}>
          <div className="mx-auto flex w-full max-w-[90rem] items-end justify-between px-12 pt-14">
            <h2 id={headingId} {...reveal("pin")} className="header-card bg-gold text-[5.5rem] text-ink">
              {heading}
            </h2>
            <p className="max-w-sm pb-2 text-ink-2">
              Filed by year, 1993 to now. Open a case for the story and the CD.
            </p>
          </div>
          <YearScrub progress={scrollYProgress} items={items} />
          <div className="relative flex flex-1 items-center">
            <motion.ol
              style={reduce ? {} : { x }}
              className="flex gap-14 pl-12"
              aria-label={heading}
            >
              {items.map((item, i) => (
                <li key={item.title} className="w-[min(21rem,23vw)] shrink-0" style={{ rotate: `${i % 2 ? 1.2 : -1}deg` }}>
                  <JewelCase item={item} priority={i < 2} />
                </li>
              ))}
              <li aria-hidden="true" className="w-[20vw] shrink-0" />
            </motion.ol>
          </div>
        </div>
      </div>

      {/* Phones and tablets: swipe the bin */}
      <div className="py-16 lg:hidden">
        <div className="px-4 sm:px-8">
          <h2 {...reveal("pin")} className="header-card bg-gold text-[3.25rem] text-ink">
            {heading}
          </h2>
          <p className="mt-5 max-w-sm text-ink-2">Filed by year, 1993 to now. Swipe the bin; open a case for the CD.</p>
        </div>
        <ol className="mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-6 sm:px-8" aria-label={heading}>
          {items.map((item) => (
            <li key={item.title} className="w-[78vw] max-w-[22rem] shrink-0 snap-start">
              <JewelCase item={item} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function YearScrub({ progress, items }: { progress: MotionValue<number>; items: CaseItem[] }) {
  const labels = items.map((i) => i.year ?? (i.badge ? "Next" : "—"));
  const index = useTransform(progress, (p) => Math.min(labels.length - 1, Math.max(0, Math.floor(p * labels.length))));
  const [current, setCurrent] = useState(labels[0]);
  useMotionValueEvent(index, "change", (v) => setCurrent(labels[v]));
  return (
    <p
      aria-hidden="true"
      className="display pointer-events-none absolute right-[-1vw] bottom-[-4vh] text-[34vh] leading-none text-ink/[0.07] select-none"
    >
      {current}
    </p>
  );
}
