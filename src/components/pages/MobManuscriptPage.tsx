import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useTransform } from "motion/react";
import { useRef } from "react";
import { featuredAlbum, products, site, socials, videoStatusLabel, videos, type VideoStatus } from "@/lib/site-data";
import { streamingDestinations } from "@/lib/music-catalog";
import { usePlayer } from "@/lib/player";
import { AlbumTrackList, albumTracks } from "@/components/kk/music";
import { ProductCard } from "@/components/shop/ShopPage";
import { Arrow, ExternalArrow, PlayGlyph, container, enter, reveal, useScrollProgress } from "@/components/kk/primitives";
import { cn } from "@/lib/utils";

const MIXHOUSE_LOGO = "/mob-manuscript/713-mixhouse.webp";
const mail = (subject: string) => `mailto:${site.bookingEmail}?subject=${encodeURIComponent(subject)}`;

/** The permanent home of the album: hear it, read the credits, take it home, follow the rollout. */
export function MobManuscriptPage() {
  return (
    <>
      <Hero />
      <Tracklist />
      <Credits />
      <GetIt />
      <Visuals />
      <Follow />
    </>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const player = usePlayer();
  const scrollYProgress = useScrollProgress(ref, ["start start", "end start"]);
  const coverY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "10%"]);
  const playable = albumTracks.filter((t) => t.audioUrl);
  const current = playable.find((t) => player.isActive(t));
  const playing = !!current && (player.playing || player.pending);
  const first = playable[0];

  const onPlay = () => {
    const track = current ?? first;
    if (track) player.toggle(track, playable);
  };

  return (
    <section ref={ref} aria-labelledby="mm-title" className="booth relative overflow-hidden">
      <div className={cn(container, "grid items-center gap-10 py-10 md:py-16 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20")}>
        <div {...enter("drop")} className="mx-auto w-full max-w-[34rem]">
          <motion.img
            style={{ y: coverY }}
            src={featuredAlbum.image}
            alt={`${featuredAlbum.title} album cover: a gold lion crest on black marble`}
            width={1254}
            height={1254}
            loading="eager"
            className="aspect-square w-full object-cover shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)]"
          />
        </div>
        <div className="min-w-0">
          <p {...enter("up", 80)} className="display-wide text-xs text-gold">
            {site.name} · Album · {featuredAlbum.year}
          </p>
          <h1 id="mm-title" {...enter("up", 140)} className="mt-4 text-[clamp(3.75rem,9vw,8.5rem)] leading-[0.82] text-on-booth">
            {featuredAlbum.title}
          </h1>
          <p {...enter("up", 220)} className="mt-6 max-w-[48ch] text-lg text-on-booth-2">
            {featuredAlbum.note}
          </p>
          <div {...enter("up", 300)} className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={onPlay} className="btn btn-red min-h-14 px-6 text-base">
              <PlayGlyph playing={playing} />
              {playing ? "Pause" : current ? "Resume the album" : "Play the album"}
            </button>
            <a href="#get-it" className="btn btn-gold min-h-14 px-6 text-base">
              Get the album <Arrow className="rotate-90" />
            </a>
          </div>
          <ul {...enter("up", 380)} aria-label="Klondike KAT on streaming services" className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-on-booth/15 pt-5">
            {streamingDestinations.map((d) => (
              <li key={d.label}>
                <a href={d.url} target="_blank" rel="noopener noreferrer" className="display-wide inline-flex min-h-11 items-center gap-1.5 text-sm text-on-booth hover:text-gold">
                  {d.label} <ExternalArrow className="size-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Tracklist() {
  const player = usePlayer();
  const current = albumTracks.find((t) => player.isActive(t));
  const art = current?.image ?? featuredAlbum.image;

  return (
    <section id="tracklist" aria-labelledby="tracklist-title" className="pegboard scroll-mt-16 py-20 md:py-28">
      <div className={cn(container, "grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16")}>
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h2 id="tracklist-title" {...reveal("pin")} className="header-card bg-gold text-[clamp(2.75rem,6vw,5rem)] text-ink">
            The tracklist
          </h2>
          <p className="mt-6 max-w-[40ch] text-ink-2">
            {albumTracks.length} songs. Press any one for its 60-second preview; it keeps playing while you look around the site.
          </p>
          <figure className="mt-8 hidden max-w-sm bg-paper p-3 pb-4 shadow-[var(--shadow-pin)] lg:block">
            <img key={art} src={art} alt="" className="aspect-square w-full object-cover" />
            <figcaption className="display-wide mt-3 text-[0.6875rem] text-ink-3" aria-live="polite">
              {current ? `Now playing: ${current.title}` : "Press a song to start"}
            </figcaption>
          </figure>
        </div>
        <div {...reveal("up", 120)} className="min-w-0">
          <AlbumTrackList tracks={albumTracks} album={featuredAlbum.title} tone="gold" />
        </div>
      </div>
    </section>
  );
}

function Credits() {
  const features = featuredAlbum.tracks
    .filter((t) => t.credit?.startsWith("feat."))
    .map((t) => ({ title: t.title, who: (t.credit ?? "").replace(/^feat\.\s*/, "") }));

  return (
    <section aria-labelledby="credits-title" className="booth py-20 md:py-28">
      <div className={cn(container, "grid gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20")}>
        <div>
          <h2 id="credits-title" {...reveal("pin")} className="header-card bg-gold text-[clamp(2.75rem,6vw,5rem)] text-ink">
            Credits
          </h2>
          <h3 className="display-wide mt-12 text-xs text-gold">Featuring</h3>
          <dl className="mt-4 border-t-2 border-on-booth/20">
            {features.map((f) => (
              <div key={f.title} className="grid gap-x-6 gap-y-1 border-b border-on-booth/15 py-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] sm:items-baseline">
                <dt className="display text-[clamp(1.75rem,2.6vw,2.25rem)] leading-[0.95] text-on-booth">{f.title}</dt>
                <dd className="text-on-booth-2">{f.who}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="flex flex-col items-start lg:pt-24">
          <img
            {...reveal("pin", 120)}
            src={MIXHOUSE_LOGO}
            alt="713 Mix House logo"
            width={388}
            height={385}
            loading="lazy"
            className="w-full max-w-xs [mask-composite:intersect] [mask-image:linear-gradient(to_right,transparent,#000_7%,#000_93%,transparent),linear-gradient(transparent,#000_5%,#000_95%,transparent)]"
          />
          <dl className="mt-8 grid gap-5">
            {featuredAlbum.credits.map((c) => (
              <div key={c.role}>
                <dt className="display-wide text-xs text-gold">{c.role}</dt>
                <dd className="display text-[clamp(2.25rem,4vw,3.25rem)] leading-[0.9] text-on-booth">{c.name}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function GetIt() {
  const merch = products.filter((p) => p.comingSoon).slice(0, 4);

  return (
    <section id="get-it" aria-labelledby="get-title" className="scroll-mt-16 bg-gold py-20 md:py-28">
      <div className={container}>
        <h2 id="get-title" {...reveal("up")} className="text-[clamp(3rem,7vw,6rem)] text-ink">
          Take it home
        </h2>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {featuredAlbum.formats.map((f, i) => (
            <li key={f.label} {...reveal("pin", i * 110)} className="flex flex-col bg-paper p-6 text-ink shadow-[var(--shadow-pin)] sm:p-7">
              <span className="display-wide self-start bg-ink px-2 py-1 text-[0.6875rem] text-gold">{f.url ? "In the store" : "Coming soon"}</span>
              <h3 className="mt-5 text-[2.25rem] leading-[0.9]">{f.label}</h3>
              <p className="mt-3 flex-1 text-ink-2">
                {f.url ? "Checkout runs on the official store at klondikekat.com." : "Not in the store yet. Reserve one by email and you are first in line."}
              </p>
              {f.url ? (
                <a href={f.url} target="_blank" rel="noopener noreferrer" className="btn btn-ink mt-6 min-h-13 w-full justify-between">
                  Buy on the official store <ExternalArrow />
                </a>
              ) : (
                <a href={mail(`Reserve: ${featuredAlbum.title}, ${f.label.toLowerCase()}`)} className="btn btn-ink mt-6 min-h-13 w-full justify-between">
                  Reserve by email <Arrow />
                </a>
              )}
            </li>
          ))}
          <li {...reveal("pin", 220)} className="flex flex-col bg-ink p-6 text-on-booth shadow-[var(--shadow-pin)] sm:p-7">
            <span className="display-wide self-start bg-gold px-2 py-1 text-[0.6875rem] text-ink">Stream</span>
            <h3 className="mt-5 text-[2.25rem] leading-[0.9]">On your app</h3>
            <p className="mt-3 flex-1 text-on-booth-2">Find {site.name} on the service you already use.</p>
            <ul className="mt-6 grid gap-2">
              {streamingDestinations.map((d) => (
                <li key={d.label}>
                  <a href={d.url} target="_blank" rel="noopener noreferrer" className="btn btn-line min-h-12 w-full justify-between text-on-booth">
                    {d.label} <ExternalArrow />
                  </a>
                </li>
              ))}
            </ul>
          </li>
        </ul>

        <div className="mt-20 flex flex-wrap items-end justify-between gap-6">
          <h3 {...reveal("up")} className="text-[clamp(2.25rem,4.5vw,3.75rem)] text-ink">
            The merch line
          </h3>
          <Link to="/shop" search={{ category: "Merch" }} className="btn btn-ink">
            All the merch <Arrow />
          </Link>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
          {merch.map((p, i) => (
            <li key={p.handle} {...reveal("pin", i * 100)}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const STATUS_TONE: Record<VideoStatus, string> = {
  watch: "bg-red text-white",
  "coming-soon": "bg-gold text-ink",
  "in-production": "bg-on-booth text-ink",
};

function Visuals() {
  const picks = videos.filter((v) => v.title === "Gun Smoke" || v.title.startsWith("We Shall Reign"));

  return (
    <section aria-labelledby="visuals-title" className="booth py-20 md:py-28">
      <div className={container}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="visuals-title" {...reveal("pin")} className="header-card bg-gold text-[clamp(2.75rem,6vw,5rem)] text-ink">
            The videos
          </h2>
          <Link to="/videos" className="btn btn-gold">
            The video room <Arrow />
          </Link>
        </div>
        <ul className="mt-12 grid gap-10 md:grid-cols-2 md:gap-8">
          {picks.map((v, i) => (
            <li key={v.title} {...reveal("up", i * 120)}>
              <article>
                <div className="relative aspect-video overflow-hidden bg-black">
                  <img src={v.image} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 size-full scale-110 object-cover opacity-40 blur-2xl" />
                  <img src={v.image} alt={`${v.title} artwork`} loading="lazy" className="relative mx-auto aspect-square h-full object-cover" />
                  <span className={cn("display-wide absolute top-4 left-4 px-2.5 py-1 text-[0.6875rem]", STATUS_TONE[v.status])}>{videoStatusLabel[v.status]}</span>
                </div>
                <h3 className="mt-5 text-[clamp(2rem,3.4vw,2.75rem)] leading-[0.92] text-on-booth">{v.title}</h3>
                <p className="mt-2 max-w-[52ch] text-on-booth-2">{v.description}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Follow() {
  return (
    <section aria-labelledby="follow-title" className="pegboard py-20 md:py-28">
      <div className={cn(container, "grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16")}>
        <div>
          <h2 id="follow-title" {...reveal("up")} className="text-[clamp(3rem,7vw,6rem)]">
            Get the drop first
          </h2>
          <p {...reveal("up", 100)} className="mt-5 max-w-[48ch] text-lg text-ink-2">
            Release news, video premieres and the first shows for {featuredAlbum.title}. Follow Kat, or send one email to get on the list.
          </p>
          <div {...reveal("up", 180)} className="mt-8 flex flex-wrap gap-3">
            <a href={mail(`Put me on the ${featuredAlbum.title} list`)} className="btn btn-red min-h-14 px-6 text-base">
              Get on the email list <Arrow />
            </a>
            {socials.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" className="btn btn-line min-h-14 text-ink">
                {s.label} {s.handle} <ExternalArrow />
              </a>
            ))}
          </div>
          <p className="mt-4 text-sm text-ink-3">The email button opens your mail app, addressed to Kat's team.</p>
        </div>
        <aside {...reveal("pin", 160)} className="bg-ink p-7 text-on-booth shadow-[var(--shadow-lift)] sm:p-9">
          <p className="display-wide text-xs text-gold">Booking and contact</p>
          <p className="display mt-3 text-[clamp(2.25rem,3.6vw,3rem)] leading-[0.92]">Shows, features, verses and beats</p>
          <Link to="/booking" className="btn btn-gold mt-7 min-h-13">
            Book Kat <Arrow />
          </Link>
          <a href={`mailto:${site.bookingEmail}`} className="mt-5 block break-all text-on-booth-2 underline decoration-gold underline-offset-4 hover:text-gold">
            {site.bookingEmail}
          </a>
        </aside>
      </div>
    </section>
  );
}
