import { createFileRoute } from "@tanstack/react-router";
import { MobManuscriptPage } from "@/components/pages/MobManuscriptPage";
import { featuredAlbum, site } from "@/lib/site-data";

const ORIGIN = "https://klondikekat.lovable.app";
const PAGE_URL = `${ORIGIN}/mob-manuscript`;
const SHARE_IMAGE = `${ORIGIN}/mob-manuscript/share.jpg`;
const TITLE = `${featuredAlbum.title} — the new album | ${site.name}`;
const DESCRIPTION = `Hear all ${featuredAlbum.tracks.length} songs from ${featuredAlbum.title}, the new album from ${site.name}, with K-Rino, Z-Ro, Diamond Dre, Flea of Street Military, Joy the Explorer and Sunday Renae. Mixed by K Water at 713 Mix House.`;

export const Route = createFileRoute("/mob-manuscript")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: `${featuredAlbum.title} by ${site.name}` },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "music.album" },
      { property: "og:url", content: PAGE_URL },
      { property: "og:image", content: SHARE_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: `${featuredAlbum.title} album cover: a gold lion crest on black marble` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: SHARE_IMAGE },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MusicAlbum",
          name: featuredAlbum.title,
          url: PAGE_URL,
          image: SHARE_IMAGE,
          datePublished: featuredAlbum.year,
          byArtist: { "@type": "MusicGroup", name: site.name },
          numTracks: featuredAlbum.tracks.length,
          track: featuredAlbum.tracks.map((t, i) => ({
            "@type": "MusicRecording",
            position: i + 1,
            name: t.credit?.startsWith("feat.") ? `${t.title} (${t.credit})` : t.title,
          })),
        }),
      },
    ],
  }),
  component: MobManuscriptPage,
});
