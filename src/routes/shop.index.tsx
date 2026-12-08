import { createFileRoute, stripSearchParams } from "@tanstack/react-router";
import { ShopPage as ShopWall } from "@/components/shop/ShopPage";
import { parseShopSearch } from "@/lib/shop-catalog";

export const Route = createFileRoute("/shop/")({
  validateSearch: parseShopSearch,
  search: { middlewares: [stripSearchParams({ category: "All" })] },
  head: () => ({
    meta: [
      { title: "Shop — Music, Merch & Tickets | Klondike Kat" },
      {
        name: "description",
        content:
          "Buy Klondike Kat music, hoodies, tees, caps, beat packs, concert tickets and festival passes direct from the artist.",
      },
      { property: "og:title", content: "Shop — Music, Merch & Tickets | Klondike Kat" },
      {
        property: "og:description",
        content: "Official Klondike Kat store: singles, albums, merch, tickets and beat packs.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShopPage,
});
function ShopPage() {
  const { category = "All" } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <ShopWall
      category={category}
      onCategoryChange={(next) => {
        void navigate({
          search: next === "All" ? {} : { category: next },
          resetScroll: false,
        }).then(() => {
          requestAnimationFrame(() => {
            document.getElementById("shop-catalog")?.scrollIntoView({
              block: "start",
              behavior: "instant",
            });
          });
        });
      }}
    />
  );
}
