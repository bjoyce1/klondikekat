import { createFileRoute, stripSearchParams } from "@tanstack/react-router";
import { ShopPage as ShopWall } from "@/components/shop/ShopPage";
import { parseShopSearch } from "@/lib/shop-catalog";

export const Route = createFileRoute("/shop/")({
  validateSearch: parseShopSearch,
  search: { middlewares: [stripSearchParams({ category: "All" })] },
  head: () => ({
    meta: [
      { title: "Shop — Music & Merch | Klondike KAT" },
      {
        name: "description",
        content:
          "Buy Klondike KAT music on CD, hoodies, tees, caps and beat packs direct from the artist.",
      },
      { property: "og:title", content: "Shop — Music & Merch | Klondike KAT" },
      {
        property: "og:description",
        content: "Official Klondike KAT store: albums on CD, merch and beat packs.",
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
