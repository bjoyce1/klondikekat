import { Link } from "@tanstack/react-router";
import { SHOW_TICKETS, events, products, socials } from "@/lib/site-data";
import { formatPrice } from "@/lib/format";
import { Arrow, ExternalArrow, container, enter, reveal } from "@/components/kk/primitives";
import { cn } from "@/lib/utils";

export function EventsPage() {
  const show = events[0]!;
  const tickets = SHOW_TICKETS ? products.filter((p) => p.category === "Tickets") : [];
  const instagram = socials.find((s) => s.label === "Instagram");
  return (
    <>
      <section aria-labelledby="shows-title" className="pegboard relative overflow-hidden">
        <div className={cn(container, "grid min-h-[calc(100svh-4rem)] items-center gap-12 py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20")}>
          <div>
            <h1 id="shows-title" {...enter("slap", 100)} className="header-card bg-gold text-[clamp(4.5rem,12vw,10rem)] text-ink">
              Shows
            </h1>
            <p className="mt-8 max-w-[44ch] text-lg text-ink-2">
              Where to catch the Lyrical Lion live. No public dates are posted right now. The next show goes up here first, with the date, the venue and the price.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {SHOW_TICKETS ? (
                <a href={show.url} target="_blank" rel="noopener noreferrer" className="btn btn-red min-h-14 px-6 text-base">
                  Register for the show <ExternalArrow />
                </a>
              ) : (
                <Link to="/booking" className="btn btn-red min-h-14 px-6 text-base">
                  Book Kat for your event <Arrow />
                </Link>
              )}
              {instagram && (
                <a href={instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-line min-h-14 text-ink">
                  Show news on Instagram <ExternalArrow />
                </a>
              )}
            </div>
          </div>

          {/* the flyer on the board */}
          <div {...enter("pin", 250)} className="relative mx-auto w-full max-w-md rotate-[2deg]">
            <span className="tape -top-3 left-8 rotate-[-8deg]" />
            <span className="tape -top-3 right-8 rotate-[7deg]" />
            <article className="@container bg-red p-7 text-white shadow-[var(--shadow-lift)] sm:p-9">
              <h2 className="text-[22cqi] leading-[0.78]">Live in concert</h2>
              <p className="mt-6 text-lg">{SHOW_TICKETS ? show.detail : "The next date is being set. Watch this board, or follow Kat for the announcement."}</p>
              <div className="mt-8 grid grid-cols-2 border-t-2 border-white/50 pt-4">
                <div>
                  <p className="display-wide text-xs opacity-80">Date</p>
                  <p className="display text-3xl">{SHOW_TICKETS ? "On the page" : "To be announced"}</p>
                </div>
                <div>
                  <p className="display-wide text-xs opacity-80">Venue</p>
                  <p className="display text-3xl">To be posted</p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {tickets.length > 0 && (
      <section aria-labelledby="tix-title" className="booth py-20 md:py-28">
        <div className={container}>
          <h2 id="tix-title" {...reveal("pin")} className="header-card bg-gold text-[clamp(2.75rem,6vw,5rem)] text-ink">
            Tickets
          </h2>
          <ul className="mt-12 grid gap-8 md:grid-cols-2">
            {tickets.map((t, i) => (
              <li key={t.handle} {...reveal("left", i * 140)}>
                <Link
                  to="/shop/$handle"
                  params={{ handle: t.handle }}
                  className="group grid grid-cols-[minmax(0,1fr)_7.5rem] bg-paper text-ink transition-transform duration-500 ease-[var(--ease-out-expo)] hover:-rotate-1 sm:grid-cols-[minmax(0,1fr)_9rem]"
                >
                  <span className="p-6 sm:p-8">
                    <span className="display-wide block text-xs text-red">Admit one</span>
                    <span className="display mt-3 block text-[clamp(2.5rem,4vw,3.5rem)]">{t.title}</span>
                    <span className="mt-2 block text-ink-2">{t.blurb}</span>
                  </span>
                  {/* the stub, past the perforation */}
                  <span className="relative flex flex-col items-center justify-center border-l-[3px] border-dashed border-ink/30 bg-gold p-4 text-center">
                    <span aria-hidden="true" className="absolute -top-3 -left-3 size-6 rounded-full bg-booth" />
                    <span aria-hidden="true" className="absolute -bottom-3 -left-3 size-6 rounded-full bg-booth" />
                    <span className="display tabular text-4xl">{formatPrice(t.price)}</span>
                    <span className="display-wide mt-3 flex items-center gap-1 text-[0.6875rem]">
                      Get it <Arrow className="size-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-xl text-on-booth-2">
            Check the event details on the official store before you check out.
          </p>
        </div>
      </section>
      )}
    </>
  );
}
