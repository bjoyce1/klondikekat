import { createFileRoute } from "@tanstack/react-router";
import { MusicPage } from "@/components/music/MusicPage";
import { diamondDre } from "@/lib/site-data";

export const Route = createFileRoute("/music")({
  head: () => ({
    meta: [
      { title: "Music & Discography | Klondike KAT" },
      {
        name: "description",
         content: `Hear Mob Manuscript by Klondike KAT, plus The Lyrical Lion, Mobbin' Muzik Melodies (1997), Biography Of A Made Man and the Exclusive Diamond Dre album with ${diamondDre.tracks.length} exclusive tracks.`,
      },
      { property: "og:title", content: "Music & Discography | Klondike KAT" },
      {
        property: "og:description",
        content:
           "Preview Mob Manuscript and explore three decades of Houston underground rap: albums, EPs and the latest singles.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: "https://klondikekat.lovable.app/music" },
    ],
  }),
  component: MusicPage,
});
