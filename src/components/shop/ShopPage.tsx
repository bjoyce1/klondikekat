import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { productCategories, products, site, type Product } from "@/lib/site-data";
import { collectionCopy, collectionProducts, isOnSale, type ShopCategory } from "@/lib/shop-catalog";
import { formatPrice } from "@/lib/format";
import { Arrow, container, enter, reveal } from "@/components/kk/primitives";
import { cn } from "@/lib/utils";

export function ShopPage({
  category,
  onCategoryChange,
}: {
  category: ShopCategory;
  onCategoryChange: (next: ShopCategory) => void;
}) {
  const items = collectionProducts(category);
  const copy = category === "All" ? null : collectionCopy[category];
  return (
    <>
      <ShopHero />
      <section id="shop-catalog" aria-labelledby="catalog-title" className="pegboard relative scroll-mt-20 py-16 md:py-24">
        <div className={container}>
          <h2 id="catalog-title" className="sr-only">
            Products
          </h2>
          <div role="tablist" aria-label="Departments" className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-3 sm:mx-0 sm:flex-wrap sm:px-0">
            {productCategories.map((c) => {
              const on = c === category;
              return (
                <button
                  key={c}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => onCategoryChange(c)}
                  className={cn(
                    "display shrink-0 px-4 pt-2.5 pb-1.5 text-[2rem] transition-[transform,background-color,box-shadow] duration-300 ease-[var(--ease-out-quart)]",
                    on
                      ? "-rotate-2 bg-gold text-ink shadow-[var(--shadow-pin)]"
                      : "bg-paper text-ink ring-2 ring-ink/80 ring-inset hover:-rotate-1 hover:bg-gold/60",
                  )}
                >
                  {c === "All" ? "Everything" : c}
                </button>
              );
            })}
          </div>
          <p aria-live="polite" className="mt-6 max-w-xl text-ink-2">
            {copy ? copy.note : `${products.length} items on the wall. Checkout happens on the official store.`}
          </p>
          <ul key={category} className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((p, i) => (
              <li key={p.handle} {...reveal("pin", (i % 4) * 90)}>
                <ProductTile product={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="booth py-14">
        <div className={cn(container, "flex flex-col gap-5 md:flex-row md:items-center md:justify-between")}>
          <p className="display text-[clamp(2.25rem,4vw,3.25rem)] text-on-booth">Checkout at the official store</p>
          <p className="max-w-md text-on-booth-2">
            Every buy button opens{" "}
            <a href={site.legacyStore} target="_blank" rel="noopener noreferrer" className="text-gold underline underline-offset-4">
              klondikekat.com
            </a>{" "}
            in a new tab, where you pick sizes and pay.
          </p>
        </div>
      </section>
    </>
  );
}

function ShopHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const signY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "40%"]);
  const signR = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -3]);
  const hoodie = products.find((p) => p.handle === "signature-hoodie")!;
  const cap = products.find((p) => p.handle === "limited-edition-cap")!;
  const cd = products.find((p) => p.handle === "the-lyrical-lion-cd")!;

  return (
    <section ref={ref} aria-labelledby="shop-title" className="pegboard relative overflow-hidden">
      <div className={cn(container, "relative grid min-h-[calc(100svh-4rem)] items-center gap-12 py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]")}>
        <motion.div style={{ y: signY, rotate: signR }} className="relative z-10 origin-top">
          {/* hanging aisle sign */}
          <span aria-hidden="true" className="absolute -top-14 left-10 h-14 w-0.5 bg-ink/70" />
          <span aria-hidden="true" className="absolute -top-14 right-10 h-14 w-0.5 bg-ink/70" />
          <div className="booth p-7 shadow-[var(--shadow-lift)] sm:p-10">
            <h1 id="shop-title" className="text-[clamp(4.5rem,11vw,10rem)] text-gold">
              The shop
            </h1>
            <p className="mt-4 max-w-[40ch] text-lg text-on-booth">
              CDs, the signature hoodie, tees, caps, beat packs and show tickets. Straight from Kat.
            </p>
            <a href="#shop-catalog" className="btn btn-gold mt-7">
              Shop the wall <Arrow className="rotate-90" />
            </a>
          </div>
        </motion.div>
        <div aria-hidden="true" className="relative mx-auto h-[26rem] w-full max-w-xl sm:h-[34rem]">
          {[
            { p: hoodie, cls: "left-[4%] top-[2%] w-[58%] rotate-[-3deg]", d: 0 },
            { p: cd, cls: "right-[2%] top-[18%] w-[42%] rotate-[4deg]", d: 140 },
            { p: cap, cls: "left-[26%] bottom-[0%] w-[44%] rotate-[2deg]", d: 280 },
          ].map(({ p, cls, d }) => (
            <div key={p.handle} {...enter("pin", d)} className={cn("absolute bg-paper p-3 pt-6 shadow-[var(--shadow-lift)]", cls)}>
              <span className="pin -top-1 left-1/2 -translate-x-1/2" />
              <img src={p.image} alt="" className="aspect-square w-full object-cover" />
              <span className="sticker tabular absolute -right-3 -bottom-3 rotate-[-6deg] bg-red px-2.5 pt-1.5 pb-1 text-2xl text-white">
                {formatPrice(p.price)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProductTile({ product: p }: { product: Product }) {
  const sale = isOnSale(p.price, p.compareAt);
  return (
    <Link
      to="/shop/$handle"
      params={{ handle: p.handle }}
      className="group relative block origin-top transition-transform duration-500 ease-[var(--ease-out-expo)] hover:rotate-[1.2deg]"
    >
      <span className="pin top-2 left-1/2 -translate-x-1/2" />
      <span className="block bg-paper p-4 pt-8 shadow-[var(--shadow-pin)] transition-shadow duration-500 group-hover:shadow-[var(--shadow-lift)]">
        <span className="relative block overflow-hidden">
          <img
            src={p.image}
            alt=""
            loading="lazy"
            className="aspect-square w-full object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
          />
          {sale && (
            <span className="sticker absolute top-2 left-2 size-16 -rotate-12 rounded-full bg-red text-base text-white">Sale</span>
          )}
        </span>
        <span className="display-wide mt-4 block text-[0.6875rem] text-ink-3">{p.category}</span>
        <span className="mt-1 flex items-end justify-between gap-4">
          <span className="display text-[1.875rem] leading-[0.9] text-ink">{p.title}</span>
          <span className="sticker tabular shrink-0 rotate-[-4deg] bg-red px-2.5 pt-1.5 pb-1 text-2xl text-white">
            {p.handle === "diamond-dre" ? `from ${formatPrice(p.price)}` : formatPrice(p.price)}
          </span>
        </span>
      </span>
    </Link>
  );
}
