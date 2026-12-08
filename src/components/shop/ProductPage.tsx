import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { diamondDre, products, type Product } from "@/lib/site-data";
import { isOnSale, productContext } from "@/lib/shop-catalog";
import { formatPrice } from "@/lib/format";
import { Arrow, ExternalArrow, container, enter, reveal } from "@/components/kk/primitives";
import { ProductTile } from "./ShopPage";
import { cn } from "@/lib/utils";

function Crumbs({ title, category }: { title: string; category: Product["category"] }) {
  return (
    <nav aria-label="Breadcrumb" className="display-wide text-xs text-ink-3">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link to="/shop" className="link-draw hover:text-ink">
            Shop
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <Link to="/shop" search={{ category: category === "Singles" ? "All" : category }} className="link-draw hover:text-ink">
            {category}
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="text-ink">
          {title}
        </li>
      </ol>
    </nav>
  );
}

function CheckoutNote({ sizes }: { sizes?: boolean }) {
  return (
    <p className="mt-4 flex items-start gap-2 text-sm text-ink-3">
      <ExternalArrow className="mt-0.5 size-3.5" />
      Opens klondikekat.com in a new tab.{sizes ? " Pick your final size there." : ""}
    </p>
  );
}

function Stage({ product, caption }: { product: Product; caption: string }) {
  return (
    <figure {...enter("pin")} className="relative bg-paper p-4 pt-9 shadow-[var(--shadow-lift)] lg:sticky lg:top-24">
      <span className="pin top-3 left-1/2 -translate-x-1/2" />
      <img src={product.image} alt={product.title} className="aspect-square w-full object-cover" />
      <figcaption className="hand mt-3 text-lg text-ink-2">{caption}</figcaption>
    </figure>
  );
}

function Related({ product }: { product: Product }) {
  const related = products.filter((p) => p.handle !== product.handle && p.category === product.category).slice(0, 3);
  const fill = related.length < 3 ? products.filter((p) => p.handle !== product.handle && !related.includes(p)).slice(0, 3 - related.length) : [];
  return (
    <section aria-labelledby="related-title" className="bg-wall-2 py-16 md:py-24">
      <div className={container}>
        <h2 id="related-title" {...reveal("pin")} className="header-card bg-gold text-[clamp(2.5rem,5vw,4rem)] text-ink">
          Also on the wall
        </h2>
        <ul className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {[...related, ...fill].map((p, i) => (
            <li key={p.handle} {...reveal("pin", i * 100)}>
              <ProductTile product={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ProductPage({ product }: { product: Product }) {
  const [size, setSize] = useState(product.options?.values[2] ?? product.options?.values[0] ?? "");
  const sale = isOnSale(product.price, product.compareAt);
  return (
    <>
      <section className="pegboard py-10 md:py-16">
        <div className={cn(container, "grid gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16")}>
          <div className="lg:order-2">
            <Crumbs title={product.title} category={product.category} />
            <h1 className="mt-6 text-[clamp(3.5rem,7vw,6.5rem)]">{product.title}</h1>
            <div className="mt-6 flex items-center gap-4">
              <span className="sticker tabular rotate-[-4deg] bg-red px-3 pt-2 pb-1.5 text-4xl text-white">{formatPrice(product.price)}</span>
              {sale && product.compareAt && <span className="text-lg text-ink-3 line-through">{formatPrice(product.compareAt)}</span>}
            </div>
            <p className="mt-6 max-w-[52ch] text-lg text-ink-2">{product.blurb}</p>
            {product.options && (
              <fieldset className="mt-8">
                <legend className="display-wide text-xs text-ink-3">{product.options.name}</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.options.values.map((v) => (
                    <button
                      key={v}
                      type="button"
                      aria-pressed={size === v}
                      onClick={() => setSize(v)}
                      className={cn(
                        "display min-h-12 min-w-14 px-3 pt-1.5 text-2xl transition-colors",
                        size === v ? "bg-ink text-gold" : "bg-paper text-ink ring-2 ring-ink ring-inset hover:bg-gold",
                      )}
                    >
                      {v}
                    </button>
                  ))}
                </div>
                <p className="mt-3 text-sm text-ink-3">Your pick here is a reminder; you choose the final size at checkout.</p>
              </fieldset>
            )}
            <a href={product.externalUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ink mt-8 min-h-14 w-full justify-between text-base sm:w-auto sm:min-w-80">
              Buy{size ? ` · size ${size}` : ""} on the official store <ExternalArrow />
            </a>
            <CheckoutNote sizes={Boolean(product.options)} />
          </div>
          <div className="lg:order-1">
            <Stage product={product} caption={productContext(product).toLowerCase()} />
          </div>
        </div>
      </section>
      <Related product={product} />
    </>
  );
}

const formats = [
  { id: "cd", label: "Physical CD", price: diamondDre.cdPrice, compareAt: diamondDre.cdCompareAt, href: diamondDre.cdUrl },
  { id: "album", label: "Album download", price: diamondDre.albumPrice, href: diamondDre.albumUrl },
  { id: "songs", label: "Single songs", price: diamondDre.singlePrice, href: "#dre-tracks" },
] as const;

export function DiamondDrePage() {
  const product = products.find((p) => p.handle === diamondDre.handle)!;
  const [formatId, setFormatId] = useState<(typeof formats)[number]["id"]>("cd");
  const format = formats.find((f) => f.id === formatId)!;
  return (
    <>
      <section className="pegboard py-10 md:py-16">
        <div className={cn(container, "grid gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16")}>
          <div className="lg:order-2">
            <Crumbs title="Diamond Dre" category="Albums" />
            <h1 className="mt-6 text-[clamp(3.5rem,7vw,6.5rem)]">Diamond Dre</h1>
            <p className="mt-6 max-w-[52ch] text-lg text-ink-2">{diamondDre.blurb}</p>
            <fieldset className="mt-8">
              <legend className="display-wide text-xs text-ink-3">Choose a format</legend>
              <div className="mt-3 grid gap-2">
                {formats.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={f.id === formatId}
                    onClick={() => setFormatId(f.id)}
                    className={cn(
                      "flex min-h-16 items-center justify-between px-5 text-left transition-colors",
                      f.id === formatId ? "bg-ink text-gold" : "bg-paper text-ink ring-2 ring-ink ring-inset hover:bg-gold",
                    )}
                  >
                    <span className="display text-[2rem]">{f.label}</span>
                    <span className="tabular flex items-baseline gap-2 font-bold">
                      {"compareAt" in f && <span className="text-sm line-through opacity-70">{formatPrice(f.compareAt)}</span>}
                      {formatPrice(f.price)}
                      {f.id === "songs" && <span className="text-xs">each</span>}
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>
            <div aria-live="polite">
              {format.id === "songs" ? (
                <a href="#dre-tracks" className="btn btn-ink mt-6 min-h-14 w-full justify-between text-base sm:w-auto sm:min-w-80">
                  Choose a song <Arrow className="rotate-90" />
                </a>
              ) : (
                <a href={format.href} target="_blank" rel="noopener noreferrer" className="btn btn-ink mt-6 min-h-14 w-full justify-between text-base sm:w-auto sm:min-w-80">
                  Buy the {format.label.toLowerCase()} <ExternalArrow />
                </a>
              )}
            </div>
            <CheckoutNote />
          </div>
          <div className="lg:order-1">
            <Stage product={product} caption="cd · download · single songs" />
          </div>
        </div>
      </section>
      <section id="dre-tracks" aria-labelledby="dre-tracks-title" className="booth scroll-mt-20 py-16 md:py-24">
        <div className={container}>
          <h2 id="dre-tracks-title" {...reveal("pin")} className="header-card bg-gold text-[clamp(2.5rem,5vw,4rem)] text-ink">
            Pick your record
          </h2>
          <ol className="mt-10 border-t border-on-booth/15">
            {diamondDre.tracks.map((t, i) => (
              <li key={t.title} className="border-b border-on-booth/15">
                <a
                  href={t.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-4 py-4 text-on-booth hover:text-gold"
                >
                  <span className="tabular text-sm text-on-booth-2">{String(i + 1).padStart(2, "0")}</span>
                  <span className="display truncate text-[clamp(1.75rem,3vw,2.5rem)]">{t.title}</span>
                  <span className="display-wide flex items-center gap-2 text-xs text-on-booth-2 group-hover:text-gold">
                    Buy {formatPrice(diamondDre.singlePrice)} <ExternalArrow className="size-3.5" />
                  </span>
                </a>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-on-booth-2">Each song opens on the official store in a new tab.</p>
        </div>
      </section>
      <Related product={product} />
    </>
  );
}

export function ShopNotFound() {
  return (
    <section className="pegboard flex min-h-[70vh] items-center py-24">
      <div className={cn(container, "text-center")}>
        <h1 className="header-card bg-gold text-[clamp(3.5rem,8vw,6rem)] text-ink">Sold out or gone</h1>
        <p className="mx-auto mt-8 max-w-md text-ink-2">That item isn't on the wall anymore. Everything we carry is in the shop.</p>
        <Link to="/shop" className="btn btn-ink mt-8">
          Back to the shop <Arrow />
        </Link>
      </div>
    </section>
  );
}
