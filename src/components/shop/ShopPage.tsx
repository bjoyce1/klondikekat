import { Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { featuredAlbum, products, site, type Product } from "@/lib/site-data";
import { collectionProducts, collections, isOnSale, priceLabel, productContext, type ShopCategory } from "@/lib/shop-catalog";
import { formatPrice } from "@/lib/format";
import { Arrow, ExternalArrow, container, enter, reveal } from "@/components/kk/primitives";
import { cn } from "@/lib/utils";

/* ---------------------------------------------------------------- helpers */

const LABEL: Record<ShopCategory, string> = {
  All: "Everything",
  Albums: "Records",
  Merch: "Merch",
  Production: "Production",
};

/** The face of each department in the hero index. */
const LEAD: Record<ShopCategory, string> = {
  All: "signature-hoodie",
  Albums: "the-lyrical-lion-cd",
  Merch: "signature-hoodie",
  Production: "beats-for-days",
};

/** Two big tiles in the default "Everything" view; with them the 4-column grid closes evenly. */
const FEATURED = new Set(["signature-hoodie", "diamond-dre"]);
const PICK_NOTE: Record<string, string> = {
  "signature-hoodie": "Kat's pick",
  "diamond-dre": "CD, download or by the song",
};

const byHandle = (h: string) => products.find((p) => p.handle === h)!;

export function shortTitle(p: Product) {
  if (p.handle === "diamond-dre") return "Diamond Dre";
  return p.title.replace(/\s+—\s+Physical CD$/, "");
}

function cardMeta(p: Product) {
  if (p.options) {
    const v = p.options.values;
    return `Sizes ${v[0]}–${v[v.length - 1]}`;
  }
  return productContext(p).toLowerCase().replace(/ \/ /g, " · ");
}

type Sort = "featured" | "price-asc" | "price-desc";

/* ------------------------------------------------------------------- page */

export function ShopPage({
  category,
  onCategoryChange,
}: {
  category: ShopCategory;
  onCategoryChange: (next: ShopCategory) => void;
}) {
  const [sort, setSort] = useState<Sort>("featured");
  const items = useMemo(() => {
    const list = [...collectionProducts(category)];
    // Items without a price yet go last in either direction.
    const soon = (p: Product) => (p.comingSoon ? 1 : 0);
    if (sort === "price-asc") list.sort((a, b) => soon(a) - soon(b) || a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => soon(a) - soon(b) || b.price - a.price);
    return list;
  }, [category, sort]);
  const showFeatures = category === "All" && sort === "featured";
  // In the 4-wide grid each big tile takes four cells. When the cells leave a two-cell gap,
  // a wide album tile closes the last row instead of leaving it ragged.
  const bigCount = showFeatures ? items.filter((p) => FEATURED.has(p.handle)).length : 0;
  const albumTile = showFeatures && (items.length + bigCount * 3) % 4 === 2;

  return (
    <>
      <ShopHero onPick={onCategoryChange} />

      <section id="shop-catalog" aria-labelledby="catalog-title" className="relative scroll-mt-16 bg-wall pb-20 md:pb-28">
        <h2 id="catalog-title" className="sr-only">
          Products
        </h2>

        {/* sticky toolbar: departments, count, sort */}
        <div className="sticky top-16 z-20 border-y-2 border-ink bg-wall">
          <div className={cn(container, "flex items-center gap-4 py-3")}>
            <div role="tablist" aria-label="Departments" className="-mx-1 flex min-w-0 flex-1 gap-1.5 overflow-x-auto px-1 py-1 [scrollbar-width:none]">
              {(["All", ...collections] as ShopCategory[]).map((c) => {
                const on = c === category;
                const count = collectionProducts(c).length;
                return (
                  <button
                    key={c}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => onCategoryChange(c)}
                    className={cn(
                      "display-wide flex min-h-11 shrink-0 items-center gap-2 px-4 text-[0.8125rem] transition-colors duration-200",
                      on ? "bg-ink text-gold" : "text-ink hover:bg-ink/8",
                    )}
                  >
                    {LABEL[c]}
                    <span className={cn("tabular text-[0.6875rem]", on ? "text-on-booth-2" : "text-ink-3")}>{count}</span>
                  </button>
                );
              })}
            </div>
            <label className="hidden shrink-0 items-center gap-2 sm:flex">
              <span className="display-wide text-[0.6875rem] text-ink-3">Sort</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="display-wide min-h-11 cursor-pointer appearance-none bg-paper bg-[linear-gradient(45deg,transparent_50%,currentColor_50%),linear-gradient(135deg,currentColor_50%,transparent_50%)] bg-[size:5px_5px,5px_5px] bg-[position:calc(100%-17px)_50%,calc(100%-12px)_50%] bg-no-repeat py-0 pr-9 pl-3 text-[0.75rem] text-ink ring-2 ring-ink ring-inset"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price, low to high</option>
                <option value="price-desc">Price, high to low</option>
              </select>
            </label>
          </div>
        </div>

        <div className={container}>
          <p aria-live="polite" className="display-wide mt-8 flex items-baseline justify-between gap-4 text-[0.75rem] text-ink-3">
            <span>
              {items.length} {items.length === 1 ? "item" : "items"}
              {category !== "All" && <> in {LABEL[category]}</>}
            </span>
            <span className="hidden sm:inline">Checkout on klondikekat.com</span>
          </p>

          <ul
            key={`${category}-${sort}`}
            className={cn(
              "mt-6 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:gap-x-8 lg:gap-y-14",
              // small departments get bigger cards instead of an empty fourth column
              items.length <= 3 ? "lg:grid-cols-3" : "lg:grid-cols-4",
              showFeatures && "grid-flow-dense",
            )}
          >
            {(showFeatures ? featuredOrder(items) : items).map((p, i) => {
              const big = showFeatures && FEATURED.has(p.handle);
              return (
                <li key={p.handle} {...reveal("up", (i % 4) * 70)} className={cn(big && "col-span-2 lg:row-span-2")}>
                  <ProductCard product={p} big={big} priority={i < 4} />
                </li>
              );
            })}
            {albumTile && (
              <li {...reveal("up", 140)} className="col-span-2">
                <AlbumTile />
              </li>
            )}
          </ul>
        </div>
      </section>

      <HowItWorks />
    </>
  );
}

/** The new album, closing out the full wall: the shop's way back to the music. */
function AlbumTile() {
  return (
    <Link to="/mob-manuscript" className="group grid h-full grid-cols-[minmax(0,1fr)_minmax(0,1fr)] overflow-hidden bg-ink text-on-booth shadow-[0_0_0_1px_rgb(14_13_11/0.1)] transition-shadow duration-500 hover:shadow-[var(--shadow-lift)]">
      <span className="relative block overflow-hidden">
        <img src={featuredAlbum.image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-[900ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]" />
      </span>
      <span className="flex flex-col justify-between gap-6 p-5 sm:p-7">
        <span>
          <span className="display-wide block text-[0.6875rem] text-gold">The new album</span>
          <span className="display mt-3 block text-[clamp(2rem,3.2vw,3.25rem)] leading-[0.86]">{featuredAlbum.title}</span>
        </span>
        <span className="display-wide flex items-center justify-between gap-3 text-[0.75rem]">
          Hear all {featuredAlbum.tracks.length} songs
          <span className="grid size-10 place-items-center bg-gold text-ink transition-transform duration-300 group-hover:translate-x-1">
            <Arrow />
          </span>
        </span>
      </span>
    </Link>
  );
}

/** Hoodie top-left, Diamond Dre bottom-right: a 4-wide dense grid then closes into four full rows. */
function featuredOrder(list: Product[]) {
  const hoodie = list.find((p) => p.handle === "signature-hoodie");
  const dre = list.find((p) => p.handle === "diamond-dre");
  const rest = list.filter((p) => !FEATURED.has(p.handle));
  const merch = rest.filter((p) => p.category === "Merch" && !p.comingSoon);
  const soon = rest.filter((p) => p.comingSoon);
  const other = rest.filter((p) => p.category !== "Merch");
  // Buyable goods hold the curated layout; pieces not in the store yet close it out in full rows.
  return [hoodie, ...merch, ...other.slice(0, 4), dre, ...other.slice(4), ...soon].filter(Boolean) as Product[];
}

/* ------------------------------------------------------------------- hero */

function ShopHero({ onPick }: { onPick: (c: ShopCategory) => void }) {
  const [hover, setHover] = useState<ShopCategory>("All");
  const lead = byHandle(LEAD[hover]);

  return (
    <section aria-labelledby="shop-title" className="pegboard relative overflow-hidden">
      <div className={cn(container, "grid gap-10 py-12 md:py-16 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-16")}>
        <div>
          <h1 id="shop-title" {...enter("up")} className="text-[clamp(4.75rem,12vw,11rem)] leading-[0.8]">
            The shop
          </h1>
          <p {...enter("up", 120)} className="mt-5 max-w-[46ch] text-lg text-ink-2">
            Official Klondike KAT goods. Records on CD, the signature hoodie, tees, caps and beat packs, straight from Kat.
          </p>

          {/* department index: hover previews, click filters */}
          <ol {...enter("up", 220)} aria-label="Shop by department" className="mt-10 border-t-2 border-ink" onMouseLeave={() => setHover("All")}>
            {collections.map((c, i) => {
              const n = collectionProducts(c).length;
              const on = hover === c;
              return (
                <li key={c} className="border-b-2 border-ink">
                  <button
                    type="button"
                    onClick={() => onPick(c)}
                    onMouseEnter={() => setHover(c)}
                    onFocus={() => setHover(c)}
                    onBlur={() => setHover("All")}
                    className="group grid w-full grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-3 py-3 text-left sm:grid-cols-[3.5rem_minmax(0,1fr)_auto] sm:py-4"
                  >
                    <span className="tabular display-wide text-xs text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                    <span
                      className={cn(
                        "display text-[clamp(2.5rem,5.2vw,4.75rem)] leading-[0.85] transition-[transform,color] duration-500 ease-[var(--ease-out-expo)]",
                        on ? "translate-x-3 text-ink" : "text-ink/80",
                      )}
                    >
                      {LABEL[c]}
                    </span>
                    <span className="flex items-center gap-3">
                      <span className="tabular display-wide text-xs text-ink-3">
                        {n} {n === 1 ? "item" : "items"}
                      </span>
                      <span
                        className={cn(
                          "grid size-10 place-items-center transition-[background-color,color] duration-300",
                          on ? "bg-gold text-ink" : "text-ink",
                        )}
                      >
                        <Arrow className="rotate-90" />
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* the stage: whichever department you're pointing at */}
        <div {...enter("pin", 150)} className="relative mx-auto w-full max-w-[34rem] max-lg:max-w-sm">
          <div className="relative bg-paper p-3 shadow-[var(--shadow-lift)] sm:p-4">
            <span className="pin -top-1.5 left-1/2 -translate-x-1/2" />
            <div className="relative aspect-square overflow-hidden bg-wall-2">
              {collections.map((c) => {
                const p = byHandle(LEAD[c]);
                const shown = hover === c || (hover === "All" && c === "Merch");
                return (
                  <img
                    key={c}
                    src={p.image}
                    alt=""
                    fetchPriority={c === "Merch" ? "high" : "auto"}
                    loading={c === "Merch" ? "eager" : "lazy"}
                    className={cn(
                      "absolute inset-0 size-full object-cover transition-[opacity,transform] duration-700 ease-[var(--ease-out-expo)]",
                      shown ? "scale-100 opacity-100" : "scale-[1.06] opacity-0",
                    )}
                  />
                );
              })}
            </div>
            <Link to="/shop/$handle" params={{ handle: lead.handle }} className="group mt-3 flex items-end justify-between gap-4 sm:mt-4">
              <span className="min-w-0">
                <span className="hand block text-lg text-ink-2">{hover === "All" ? "Kat's pick" : `${LABEL[hover]} on the wall`}</span>
                <span className="display block text-[clamp(1.75rem,2.6vw,2.25rem)] leading-[0.9] text-ink">{shortTitle(lead)}</span>
              </span>
              <span className="flex shrink-0 items-center gap-3">
                <span className="display tabular text-[1.75rem] leading-none text-ink">{priceLabel(lead)}</span>
                <span className="grid size-11 place-items-center bg-ink text-gold transition-transform duration-300 group-hover:translate-x-1">
                  <Arrow />
                </span>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- card */

export function ProductCard({ product: p, big = false, priority = false }: { product: Product; big?: boolean; priority?: boolean }) {
  const sale = isOnSale(p.price, p.compareAt);
  const from = p.handle === "diamond-dre";
  const note = big ? PICK_NOTE[p.handle] : undefined;
  return (
    <Link to="/shop/$handle" params={{ handle: p.handle }} className="group flex h-full flex-col">
      <span
        className={cn(
          "relative block overflow-hidden bg-paper shadow-[0_0_0_1px_rgb(14_13_11/0.1)] transition-shadow duration-500 group-hover:shadow-[var(--shadow-lift)]",
          big ? "aspect-square lg:aspect-auto lg:min-h-0 lg:flex-1" : "aspect-square",
        )}
      >
        <img
          src={p.image}
          alt=""
          loading={priority ? "eager" : "lazy"}
          className="absolute inset-0 size-full object-cover transition-transform duration-[900ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
        />
        <span className="absolute top-3 left-3 flex flex-col items-start gap-2">
          {sale && <span className="display-wide bg-red px-2.5 py-1 text-[0.6875rem] text-white">Sale</span>}
          {note && <span className="hand -rotate-2 bg-gold px-3 pt-1 pb-0.5 text-lg text-ink shadow-[var(--shadow-pin)] sm:text-xl">{note}</span>}
        </span>

        {/* hover bar: sizes for apparel, otherwise a plain prompt */}
        <span className="absolute inset-x-0 bottom-0 hidden translate-y-full items-center justify-between gap-3 bg-ink px-4 py-3 text-on-booth transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0 group-focus-visible:translate-y-0 md:flex">
          {p.options ? (
            <span className="flex flex-wrap gap-1.5">
              {p.options.values.map((v) => (
                <span key={v} className="display-wide grid min-w-8 place-items-center px-1.5 py-1 text-[0.6875rem] ring-1 ring-on-booth/40 ring-inset">
                  {v}
                </span>
              ))}
            </span>
          ) : (
            <span className="display-wide text-[0.75rem]">{from ? "Pick a format" : "View item"}</span>
          )}
          <span className="text-gold">
            <Arrow />
          </span>
        </span>
      </span>

      <span className={cn("mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-4 gap-y-1", big && "lg:mt-5")}>
        <span className={cn("display leading-[0.92] text-ink", big ? "text-[clamp(1.75rem,3vw,3rem)]" : "text-[clamp(1.25rem,1.9vw,1.75rem)]")}>
          {shortTitle(p)}
        </span>
        {p.comingSoon ? (
          <span className="display-wide mt-0.5 bg-ink px-2 py-1 text-[0.6875rem] whitespace-nowrap text-gold">Coming soon</span>
        ) : (
        <span className="text-right">
          <span
            className={cn(
              "display tabular block leading-none",
              sale ? "text-red" : "text-ink",
              big ? "text-[clamp(1.5rem,2.4vw,2.25rem)]" : "text-[clamp(1.125rem,1.6vw,1.5rem)]",
            )}
          >
            {from && <span className="display-wide mr-1 align-middle text-[0.6875rem] text-ink-3">from</span>}
            {formatPrice(p.price)}
          </span>
          {sale && p.compareAt && <span className="tabular block text-xs text-ink-3 line-through">{formatPrice(p.compareAt)}</span>}
        </span>
        )}
        <span className="display-wide col-span-2 text-[0.6875rem] text-ink-3">{cardMeta(p)}</span>
      </span>
    </Link>
  );
}

/** Kept for existing imports. */
export const ProductTile = ProductCard;

/* ------------------------------------------------------------ how it works */

function HowItWorks() {
  const steps = [
    { n: "01", title: "Pick it here", body: "Browse the wall, check sizes and formats, and preview the music before you buy." },
    { n: "02", title: "Check out there", body: "Every buy button opens the official store at klondikekat.com in a new tab." },
    { n: "03", title: "Straight from Kat", body: "Official Klondike KAT goods, sold by Kat's own store." },
  ];
  return (
    <section aria-labelledby="how-title" className="booth py-16 md:py-24">
      <div className={container}>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 id="how-title" {...reveal("up")} className="text-[clamp(2.75rem,6vw,5rem)] text-on-booth">
            How buying works
          </h2>
          <a {...reveal("up", 100)} href={site.legacyStore} target="_blank" rel="noopener noreferrer" className="btn btn-line-booth self-start md:self-auto">
            Open klondikekat.com <ExternalArrow />
          </a>
        </div>
        <ol className="mt-12 grid gap-px bg-on-booth/15 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.n} {...reveal("up", i * 100)} className="bg-booth p-6 md:p-8">
              <span className="tabular display-wide text-xs text-gold">{s.n}</span>
              <p className="display mt-4 text-[2.25rem] leading-[0.9] text-on-booth">{s.title}</p>
              <p className="mt-3 max-w-[34ch] text-on-booth-2">{s.body}</p>
            </li>
          ))}
        </ol>
        <Link to="/music" hash="listen" className="link-draw display-wide mt-10 inline-flex items-center gap-2 text-sm text-gold">
          Hear the singles before you buy <Arrow />
        </Link>
      </div>
    </section>
  );
}
