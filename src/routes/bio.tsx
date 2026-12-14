import { createFileRoute } from "@tanstack/react-router";
import { BioPage } from "@/components/pages/BioPage";

export const Route = createFileRoute("/bio")({
  head: () => ({
    meta: [
      { title: "Artist Bio — The History & Mystery | Klondike KAT" },
      {
        name: "description",
        content:
          "The story of Klondike KAT: South Park Houston lyricist, producer and singer, S.P.C. member since 1992, from the 1993 Hustler EP to Mobbin' Muzik Melodies and beyond.",
      },
      { property: "og:title", content: "Artist Bio — The History & Mystery of Klondike KAT" },
      {
        property: "og:description",
        content:
          "Thirty years of Houston underground rap: S.P.C., Killa Klan, Wreckless Klan, DJ Screw and a catalog of classics.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BioPage,
});
