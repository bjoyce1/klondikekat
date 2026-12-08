import { images, services, site } from "@/lib/site-data";
import { formatPrice } from "@/lib/format";
import { ExternalArrow, container, enter, reveal } from "@/components/kk/primitives";
import { cn } from "@/lib/utils";
import { Mail } from "lucide-react";

const mailto = (subject: string) => `mailto:${site.bookingEmail}?subject=${encodeURIComponent(subject)}`;

const orders = [
  ...services.map((s) => ({ title: s.title, from: s.from as number | undefined, description: s.description })),
  {
    title: "Live booking",
    from: undefined,
    description: "Shows, festivals and features. Send the date, city, venue and what you have in mind.",
  },
];

export function BookingPage() {
  return (
    <>
      <section aria-labelledby="book-title" className="pegboard relative overflow-hidden">
        <div className={cn(container, "grid min-h-[calc(100svh-4rem)] items-center gap-12 py-14 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-20")}>
          <div>
            <h1 id="book-title" className="text-[clamp(5rem,13vw,11rem)]">
              Book <span className="header-card bg-gold px-3">Kat</span>
            </h1>
            <p className="mt-8 max-w-[46ch] text-lg text-ink-2">
              Shows, verses, custom beats, mixing and mastering. Every request is handled personally: tell Kat what you need and he'll quote it.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={mailto("Booking enquiry — Klondike Kat")} className="btn btn-red min-h-14 px-6 text-base">
                <Mail className="size-5" aria-hidden="true" /> Email booking
              </a>
              <a href="https://bookspc.com" target="_blank" rel="noopener noreferrer" className="btn btn-line min-h-14 text-ink">
                Book a show on BookSPC <ExternalArrow />
              </a>
            </div>
            <p className="mt-4 text-sm break-all text-ink-3">{site.bookingEmail}</p>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <figure {...enter("pin", 150)} className="rotate-[-2deg] bg-paper p-3 pb-12 shadow-[var(--shadow-lift)]">
              <span className="pin -top-1 left-1/2 -translate-x-1/2" />
              <img src={images.studioSession} alt="Klondike Kat working the board in the studio" className="aspect-[4/5] w-full object-cover object-[30%_50%]" />
              <figcaption className="hand mt-3 text-xl">The booth is open</figcaption>
            </figure>
            <span {...enter("stamp", 600)} className="sticker absolute -right-4 -bottom-6 size-32 rotate-[10deg] rounded-full bg-red text-2xl text-white">
              From
              <br />
              {formatPrice(150).replace(".00", "")}
            </span>
          </div>
        </div>
      </section>

      <section aria-labelledby="orders-title" className="bg-wall-2 py-20 md:py-28">
        <div className={container}>
          <h2 id="orders-title" {...reveal("pin")} className="header-card bg-ink text-[clamp(2.75rem,6vw,5rem)] text-gold">
            Special orders
          </h2>
          <ul className="mt-14 grid gap-10 md:grid-cols-2 xl:grid-cols-4 xl:gap-6">
            {orders.map((o, i) => (
              <li key={o.title} {...reveal("pin", i * 110)} className={i % 2 ? "rotate-[1.2deg]" : "rotate-[-1deg]"}>
                {/* an order slip: torn top edge, ruled lines */}
                <article className="kk-slip relative flex h-full flex-col bg-paper p-6 pt-9 shadow-[var(--shadow-pin)]">
                  <h3 className="text-[2.5rem] leading-[0.88]">{o.title}</h3>
                  <p className="mt-4 flex-1 bg-[repeating-linear-gradient(transparent_0_1.6rem,rgb(14_13_11/0.12)_1.6rem_calc(1.6rem+1px))] leading-[1.6rem] text-ink-2">
                    {o.description}
                  </p>
                  <div className="mt-6 flex items-end justify-between gap-3">
                    <span className="sticker tabular rotate-[-5deg] rounded-[2px] bg-red px-2.5 pt-1.5 pb-1 text-2xl text-white">
                      {o.from ? `From ${formatPrice(o.from).replace(".00", "")}` : "Quote"}
                    </span>
                    <a href={mailto(`${o.title} — Klondike Kat`)} className="btn btn-ink min-h-11 px-4 text-xs">
                      Request <ExternalArrow className="size-3.5" />
                    </a>
                  </div>
                </article>
              </li>
            ))}
          </ul>
          <style>{`.kk-slip{-webkit-mask:linear-gradient(#000 0 0) 0 .6rem/100% 100% no-repeat,radial-gradient(circle .45rem at 50% 0,#0000 98%,#000) 0 0/1.1rem .6rem repeat-x;mask:linear-gradient(#000 0 0) 0 .6rem/100% 100% no-repeat,radial-gradient(circle .45rem at 50% 0,#0000 98%,#000) 0 0/1.1rem .6rem repeat-x}`}</style>
        </div>
      </section>

      <section aria-labelledby="how-title" className="booth py-20 md:py-24">
        <div className={cn(container, "grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center")}>
          <h2 id="how-title" className="text-[clamp(3rem,6vw,5.5rem)] text-on-booth">
            Send the <span className="text-gold">details</span>, get a quote
          </h2>
          <ol className="grid gap-px bg-on-booth/15 sm:grid-cols-3">
            {[
              ["Email", "What you need, your timeline, and a reference record or two."],
              ["Quote", "Kat comes back with the price and the plan."],
              ["Session", "Lock the date and get to work."],
            ].map(([t, d], i) => (
              <li key={t} {...reveal("up", i * 100)} className="bg-booth p-6">
                <p className="display text-6xl text-gold">{i + 1}</p>
                <p className="display mt-4 text-3xl text-on-booth">{t}</p>
                <p className="mt-2 text-on-booth-2">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
