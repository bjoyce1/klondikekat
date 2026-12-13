import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useTransform } from "motion/react";
import { useRef } from "react";
import { diamondDre, featuredAlbum, newSingles, releases } from "@/lib/site-data";
import { streamingDestinations } from "@/lib/music-catalog";
import { usePlayer } from "@/lib/player";
import { formatPrice } from "@/lib/format";
import { Arrow, ExternalArrow, PlayGlyph, Sticker, container, enter, reveal, useScrollProgress } from "@/components/kk/primitives";
import { AlbumTrackList, CrateDig, ListeningStation, albumTracks, singleTracks } from "@/components/kk/music";
import { crateItems } from "@/components/home/Home";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const covers = [
  featuredAlbum.image,
  ...newSingles.map((s) => s.image),
  ...releases.map((r) => r.image),
];

export function MusicPage() {
  return (
    <>
      <CoverWall />
      <ReturnSingle />
      <Endcap />
      <ListeningStation id="listen" />
      <div id="bins">
        <CrateDig items={crateItems} heading="The Bins" />
      </div>
      <DiamondDreCounter />
      <Elsewhere />
    </>
  );
}

function CoverWall() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const player = usePlayer();
  const scrollYProgress = useScrollProgress(ref, ["start start", "end start"]);
  const up = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "-28%"]);
  const down = useTransform(scrollYProgress, [0, 1], reduce ? ["-14%", "-14%"] : ["-14%", "8%"]);
  const cols = [0, 1, 2, 3, 4, 5].map((c) => covers.filter((_, i) => i % 6 === c).concat(covers.filter((_, i) => (i + c) % 5 === 0)).slice(0, 5));
  const latest = singleTracks[0]!;
  const latestPlaying = player.isActive(latest) && (player.playing || player.pending);

  return (
    <section ref={ref} aria-labelledby="music-title" className="pegboard relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 grid grid-cols-3 gap-4 px-3 sm:grid-cols-4 sm:gap-6 sm:px-8 lg:grid-cols-6 lg:px-12">
        {cols.map((col, c) => (
          <motion.div key={c} style={{ y: c % 2 ? down : up }} className={cn("flex flex-col gap-4 sm:gap-6", c > 2 && "hidden sm:flex", c > 3 && "sm:hidden lg:flex")}>
            {col.map((src, i) => (
              <span key={i} className="jewel-case shrink-0" style={{ rotate: `${((c + i) % 3) - 1}deg` }}>
                <img src={src} alt="" loading={c < 3 && i < 2 ? "eager" : "lazy"} />
              </span>
            ))}
          </motion.div>
        ))}
      </div>
      <div className="relative flex min-h-[calc(100svh-4rem)] items-end px-3 pt-[38vh] pb-6 sm:px-8 sm:pb-10 lg:items-center lg:px-12 lg:pt-0 lg:pb-0">
        <div
          {...enter("up", 150)}
          className="relative w-full max-w-[44rem] bg-paper/80 p-6 pt-12 shadow-[var(--shadow-lift)] sm:p-10 sm:pt-14"
        >
          <span className="pin -top-1.5 left-8" />
          <span className="pin -top-1.5 right-8" />
          <h1 id="music-title" className="text-[clamp(4rem,10vw,9rem)]">
            Every record on the wall
          </h1>
          <p className="mt-5 max-w-[46ch] text-lg text-ink-2">
            From The Lyrical Lion in 1993 to the singles dropping now. Preview the new ones, open the old ones, take a CD home.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button type="button" onClick={() => player.toggle(latest, singleTracks)} className="btn btn-red min-h-13">
              <PlayGlyph playing={latestPlaying} />
              {latestPlaying ? "Pause" : `Play ${latest.title}`}
            </button>
            <a href="#bins" className="btn btn-line min-h-13 text-ink">
              Dig the bins <Arrow className="rotate-90" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ReturnSingle() {
  const player = usePlayer();
  const track = singleTracks.find((single) => single.title === "THE RETURN");
  if (!track?.audioUrl) return null;
  const active = player.isActive(track);
  const playing = active && (player.playing || player.pending);

  return (
    <section aria-labelledby="return-title" className="booth border-t-2 border-red">
      <div className={cn(container, "grid items-center gap-8 py-16 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:gap-12 md:py-20")}>
        <span className="jewel-case mx-auto w-full max-w-80">
          <img src={track.image} alt="THE RETURN single artwork" loading="lazy" />
        </span>
        <div className="min-w-0">
          <p className="display-wide text-xs text-gold">Klondike Kat · Single</p>
          <h2 id="return-title" className="mt-3 text-6xl text-on-booth sm:text-7xl">THE RETURN</h2>
          <ol aria-label="THE RETURN tracklist" className="mt-6 border-y border-on-booth/15">
            <li className="flex items-center gap-4 py-5">
              <span className="tabular text-sm text-on-booth-2">01</span>
              <span className="display min-w-0 flex-1 text-3xl text-on-booth">{track.title}</span>
              <span className="tabular text-sm text-on-booth-2">2:13</span>
            </li>
          </ol>
          <Button
            variant="ghost"
            onClick={() => player.toggle(track, singleTracks)}
            aria-label={playing ? "Pause THE RETURN preview" : "Play THE RETURN preview"}
            className="btn btn-red mt-6 min-h-14 h-auto whitespace-normal rounded-none px-6 text-base"
          >
            <PlayGlyph playing={playing} />
            {playing ? "Pause preview" : "Play 60-second preview"}
          </Button>
          {active && player.error && <p role="alert" className="mt-3 text-sm text-on-booth-2">The recording could not load. Please try playing it again.</p>}
        </div>
      </div>
    </section>
  );
}

function Endcap() {
  const hasTracks = albumTracks.length > 0;

  return (
    <section aria-labelledby="endcap-title" className="relative overflow-hidden border-y-2 border-ink bg-gold">
      <div className={cn(container, "grid items-center gap-10 py-16 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:py-20")}>
        <div {...reveal("pin")} className="relative w-56 md:w-auto">
          <span className="jewel-case">
            <img src={featuredAlbum.image} alt="Mob Manuscript cover" loading="lazy" />
          </span>
          <Sticker className="absolute -top-5 -right-6 rotate-12">
            {hasTracks ? (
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
        <div>
          <h2 id="endcap-title" {...reveal("up")} className="text-[clamp(3.5rem,8vw,7.5rem)]">
            Mob Manuscript
          </h2>
          <p {...reveal("up", 100)} className="mt-4 max-w-[52ch] text-lg text-ink-2">
            {hasTracks
              ? "The new full-length, song by song. Press a row for its 60-second preview and keep browsing; it plays on."
              : "The new full-length. The tracklist and audio land on this wall first, before anywhere else. Keep the station running in the meantime."}
          </p>
          {hasTracks && (
            <div {...reveal("up", 160)} className="mt-7 max-w-[46rem]">
              <AlbumTrackList tracks={albumTracks} album={featuredAlbum.title} tone="gold" />
            </div>
          )}
          <a {...reveal("up", 180)} href="#listen" className="btn btn-ink mt-7">
            To the listening station <Arrow className="rotate-90" />
          </a>
        </div>
      </div>
    </section>
  );
}

function DiamondDreCounter() {
  return (
    <section aria-labelledby="dre-title" className="booth relative overflow-hidden">
      <div className={cn(container, "grid gap-12 py-20 md:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]")}>
        <div>
          <h2 id="dre-title" {...reveal("pin")} className="header-card bg-gold text-[clamp(2.75rem,6vw,5rem)] text-ink">
            Diamond Dre
          </h2>
          <p className="mt-6 max-w-md text-on-booth-2">{diamondDre.blurb}</p>
          <div {...reveal("pin", 100)} className="relative mt-10 max-w-sm">
            <span className="jewel-case">
              <img src={diamondDre.image} alt="Diamond Dre album cover" loading="lazy" />
            </span>
            <span className="sticker absolute -right-4 -bottom-5 rotate-[-8deg] rounded-[2px] bg-red px-3 pt-2 pb-1.5 text-white">
              <span className="text-sm line-through opacity-80">{formatPrice(diamondDre.cdCompareAt)}</span>
              <span className="ml-2 text-3xl">{formatPrice(diamondDre.cdPrice)} CD</span>
            </span>
          </div>
        </div>
        <div>
          <ul className="grid gap-3 sm:grid-cols-2">
            <li>
              <a href={diamondDre.cdUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold min-h-16 w-full justify-between text-base">
                Physical CD {formatPrice(diamondDre.cdPrice)} <ExternalArrow />
              </a>
            </li>
            <li>
              <a href={diamondDre.albumUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line-booth min-h-16 w-full justify-between text-base">
                Album download {formatPrice(diamondDre.albumPrice)} <ExternalArrow />
              </a>
            </li>
          </ul>
          <ol className="mt-10 border-t border-on-booth/15" aria-label="Diamond Dre singles">
            {diamondDre.tracks.map((t, i) => (
              <li key={t.title} {...reveal("left", i * 60)} className="border-b border-on-booth/15">
                <a
                  href={t.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-4 py-4 text-on-booth transition-colors hover:text-gold"
                >
                  <span className="tabular text-sm text-on-booth-2">{String(i + 1).padStart(2, "0")}</span>
                  <span className="display truncate text-[clamp(1.75rem,3vw,2.5rem)]">{t.title}</span>
                  <span className="display-wide flex items-center gap-2 text-xs text-on-booth-2 group-hover:text-gold">
                    {formatPrice(diamondDre.singlePrice)} <ExternalArrow className="size-3.5" />
                  </span>
                </a>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-on-booth-2">Each single opens on the official store in a new tab.</p>
          <Link to="/shop/$handle" params={{ handle: diamondDre.handle }} className="btn btn-line-booth mt-8">
            All buying options <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Elsewhere() {
  return (
    <section aria-labelledby="elsewhere-title" className="pegboard py-16 md:py-20">
      <div className={cn(container, "flex flex-col gap-8 md:flex-row md:items-center md:justify-between")}>
        <h2 id="elsewhere-title" className="text-[clamp(2.5rem,5vw,4rem)]">
          Also on your apps
        </h2>
        <ul className="flex flex-wrap gap-3">
          {streamingDestinations.map((d) => (
            <li key={d.label}>
              <a href={d.url} target="_blank" rel="noopener noreferrer" className="btn btn-ink">
                {d.label} <ExternalArrow />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
