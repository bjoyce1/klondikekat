import albumDiamondDre from "@/assets/album-diamond-dre.jpg.asset.json";
import albumAlt from "@/assets/album-alt.jpg.asset.json";
import merchHoodie from "@/assets/merch-hoodie.jpg.asset.json";
import merchTshirt from "@/assets/merch-tshirt.jpg.asset.json";
import merchCaps from "@/assets/merch-caps.jpg.asset.json";
import beats from "@/assets/beats.jpg.asset.json";
import ticket from "@/assets/ticket.jpg.asset.json";
import festival from "@/assets/festival.jpg.asset.json";
import heroPortrait from "@/assets/hero-portrait.jpg.asset.json";
import bioPortrait from "@/assets/bio-portrait.jpg.asset.json";
import bioSquare from "@/assets/bio-square.jpg.asset.json";
import katAlt from "@/assets/kat-alt.jpg.asset.json";
import studioSession from "@/assets/studio-session.jpg.asset.json";
import cookingUp from "@/assets/cooking-up.jpg.asset.json";
import collab from "@/assets/collab.jpg.asset.json";
import videoYouWrong from "@/assets/video-you-wrong.jpg.asset.json";
import youWrongVideo from "@/assets/you-wrong.mp4.asset.json";
import youWrongPoster from "@/assets/you-wrong-poster.jpg.asset.json";
import artFlowrocious from "@/assets/Flowrocious.webp.asset.json";
import artFoolish from "@/assets/Foolish.webp.asset.json";
import artForever from "@/assets/Forever.webp.asset.json";
import artGunSmoke from "@/assets/Gun_Smoke.webp.asset.json";

import artOG from "@/assets/OG.webp.asset.json";
import artRememberMe from "@/assets/Remember_Me.webp.asset.json";
import artRideLikeTheWind from "@/assets/Ride_Like_The_Wind.webp.asset.json";
import artTakeover from "@/assets/Takeover.webp.asset.json";
import artTheReturn from "@/assets/the-return.png.asset.json";
import audioTheReturn from "@/assets/THE_RETURN.mp3.asset.json";
import audioForever from "@/assets/Forever.mp3.asset.json";
import audioOG from "@/assets/OG_feat._Flea_the_Boss_Dog.mp3.asset.json";
import audioRememberMe from "@/assets/REMEMBER_ME_feat._Krino.mp3.asset.json";
import audioTheTakeover from "@/assets/THE_TAKEOVER.mp3.asset.json";
import audioFoolish from "@/assets/FOOLISH.mp3.asset.json";
import audioFlowrocious from "@/assets/FLOWROCIOUS_feat_Joy_the_Explorer.mp3.asset.json";
import audioGunSmoke from "@/assets/GUN_SMOKE.mp3.asset.json";
import artWeShallReign from "@/assets/We_Shall_Reign.webp.asset.json";
import audioWeShallReign from "@/assets/WE_SHALL_REIGN_feat_Krino.mp3.asset.json";
import coverBiographyOfAMadeMan from "@/assets/Biography_of_a_Made_Man.png.asset.json";
import coverMobbinMuzikMelodies from "@/assets/Mobbin_Muzik_Melodies.png.asset.json";
import coverTheLyricalLion from "@/assets/The_Lyrical_Lion.png.asset.json";
import coverMobManuscript from "@/assets/mob-manuscript-cover.png.asset.json";

export const site = {
  name: "Klondike KAT",
  tagline: "The Lyrical Lion",
  city: "South Park, Houston, TX",
  bookingEmail: "klondikekatbooking@gmail.com",
  legacyStore: "https://www.klondikekat.com",
};

/** Official social profiles. Facebook goes here once its profile link is confirmed. */
export const socials = [
  { label: "Instagram", handle: "@klondikekat", url: "https://www.instagram.com/klondikekat/" },
  { label: "TikTok", handle: "@klondikekatspc", url: "https://www.tiktok.com/@klondikekatspc" },
] as const;

export const images = {
  hero: heroPortrait.url,
  bioPortrait: bioPortrait.url,
  bioSquare: bioSquare.url,
  katAlt: katAlt.url,
  studioSession: studioSession.url,
  cookingUp: cookingUp.url,
  collab: collab.url,
  videoYouWrong: videoYouWrong.url,
};

export type Product = {
  handle: string;
  title: string;
  price: number;
  compareAt?: number;
  image: string;
  category: "Singles" | "Albums" | "Merch" | "Tickets" | "Production";
  blurb: string;
  externalUrl: string;
  options?: { name: string; values: string[] };
  /** Shown on the wall but not in the klondikekat.com store yet: no price, reserve by email. */
  comingSoon?: boolean;
};

const P = "https://www.klondikekat.com/product-page";
const reserveUrl = (title: string) => `mailto:${site.bookingEmail}?subject=${encodeURIComponent(`Reserve: ${title}`)}`;

export type BundleTrack = {
  title: string;
  externalUrl: string;
  audioUrl?: string;
};

export const diamondDre = {
  handle: "diamond-dre",
  title: "Exclusive Diamond Dre Album",
  image: albumDiamondDre.url,
  cdImage: albumAlt.url,
  blurb:
    "The Diamond Dre project in one place — grab the physical CD, download the full album, or pick up songs one at a time.",
  cdPrice: 23.99,
  cdCompareAt: 29.99,
  albumPrice: 19.99,
  singlePrice: 1.99,
  cdUrl: `${P}/country-vibes-ep`,
  albumUrl: `${P}/exclusive-diamond-dre-album`,
  bundleUrl: `${P}/vip-meet-greet`,
  bundlePrice: 23.99,
  tracks: [
    { title: "Hold You Down", externalUrl: `${P}/hold-you-down-exclusive-single-from-diamond-dre-album` },
    { title: "Back On The Block", externalUrl: `${P}/back-on-the-block-exclusive-single-from-diamond-dre-album` },
    { title: "Sex Ed", externalUrl: `${P}/copy-of-copy-of-copy-of-copy-of-copy-of-exclusive-diamond-dre-album` },
    { title: "Who Kat", externalUrl: `${P}/copy-of-copy-of-copy-of-copy-of-exclusive-diamond-dre-album` },
    { title: "Slippin'", externalUrl: `${P}/copy-of-copy-of-copy-of-exclusive-diamond-dre-album` },
    { title: "Don't Cha", externalUrl: `${P}/copy-of-copy-of-exclusive-diamond-dre-album` },
    { title: "Everything", externalUrl: `${P}/copy-of-exclusive-diamond-dre-album` },
  ] as BundleTrack[],
};

/** Retired listings now folded into the Diamond Dre bundle page. */
export const productAliases: Record<string, string> = Object.fromEntries(
  [
    "hold-you-down",
    "back-on-the-block",
    "sex-ed",
    "who-kat",
    "slippin",
    "dont-cha",
    "everything",
    "exclusive-diamond-dre-album",
    "diamond-dre-album-physical",
    "albums-and-singles",
  ].map((h) => [h, diamondDre.handle]),
);

const catalog: Product[] = [
  {
    handle: diamondDre.handle,
    title: diamondDre.title,
    price: diamondDre.singlePrice,
    image: diamondDre.image,
    category: "Albums",
    blurb: diamondDre.blurb,
    externalUrl: diamondDre.albumUrl,
  },
  {
    handle: "the-lyrical-lion-cd",
    title: "The Lyrical Lion — Physical CD",
    price: 19.99,
    image: coverTheLyricalLion.url,
    category: "Albums",
    blurb: "Physical CD of The Lyrical Lion EP. Home of the classic S.P.C. click record.",
    externalUrl: `${P}/the-lyrical-lion-cd`,
  },
  {
    handle: "mobbin-muzik-melodies-cd",
    title: "Mobbin' Muzik Melodies — Physical CD",
    price: 19.99,
    image: coverMobbinMuzikMelodies.url,
    category: "Albums",
    blurb: "Physical CD of the 1997 Beatbox Records release.",
    externalUrl: `${P}/mobbin-muzik-melodies-cd`,
  },
  {
    handle: "biography-of-a-made-man-cd",
    title: "Biography Of A Made Man — Physical CD",
    price: 19.99,
    image: coverBiographyOfAMadeMan.url,
    category: "Albums",
    blurb: "Physical CD of the Biography Of A Made Man album.",
    externalUrl: `${P}/biography-of-a-made-man-cd`,
  },
  {
    handle: "signature-hoodie",
    title: "Signature Hoodie",
    price: 40,
    image: merchHoodie.url,
    category: "Merch",
    blurb: "Heavyweight hoodie with the Klondike KAT signature mark.",
    externalUrl: `${P}/signature-hoodie`,
    options: { name: "Size", values: ["S", "M", "L", "XL", "2XL"] },
  },
  {
    handle: "klondike-kat-t-shirt",
    title: "Klondike KAT T-Shirt",
    price: 20,
    image: merchTshirt.url,
    category: "Merch",
    blurb: "Classic tee repping the Lyrical Lion.",
    externalUrl: `${P}/klondike-kat-t-shirt`,
    options: { name: "Size", values: ["S", "M", "L", "XL", "2XL"] },
  },
  {
    handle: "limited-edition-cap",
    title: "Limited Edition Caps",
    price: 25,
    image: merchCaps.url,
    category: "Merch",
    blurb: "Limited run caps. Once they're gone, they're gone.",
    externalUrl: `${P}/limited-edition-cap`,
  },
  {
    handle: "weight-of-the-crown-tee",
    title: "Weight Of The Crown Tee",
    price: 0,
    comingSoon: true,
    image: "/merch/weight-of-the-crown-tee.webp",
    category: "Merch",
    blurb: "Black tee with a gold crown over “Weight of the Crown — still standing.”",
    externalUrl: reserveUrl("Weight Of The Crown Tee"),
  },
  {
    handle: "fast-talk-tee",
    title: "Fast Talk Tee",
    price: 0,
    comingSoon: true,
    image: "/merch/fast-talk-tee.webp",
    category: "Merch",
    blurb: "Two-sided black tee: “Fast talk builds hype” on one side, “slow grind builds thrones” and a gold throne on the other.",
    externalUrl: reserveUrl("Fast Talk Tee"),
  },
  {
    handle: "keep-the-manuscript-close-tee",
    title: "Keep The Manuscript Close Tee",
    price: 0,
    comingSoon: true,
    image: "/merch/keep-the-manuscript-close-tee.webp",
    category: "Merch",
    blurb: "Two-sided black tee: “Keep the manuscript close — wisdom is the only exit,” with the gold lion crest on the other side.",
    externalUrl: reserveUrl("Keep The Manuscript Close Tee"),
  },
  {
    handle: "king-of-the-jungle-tee",
    title: "King Of The Jungle Tee",
    price: 0,
    comingSoon: true,
    image: "/merch/king-of-the-jungle-tee.webp",
    category: "Merch",
    blurb: "Black tee with a crowned lion in gold.",
    externalUrl: reserveUrl("King Of The Jungle Tee"),
  },
  {
    handle: "incredible-lou-s10-tee",
    title: "Incredible Lou S-10 Tee",
    price: 0,
    comingSoon: true,
    image: "/merch/incredible-lou-s10-tee.webp",
    category: "Merch",
    blurb: "Incredible Lou’s S-10 under the Klondike KAT panther.",
    externalUrl: reserveUrl("Incredible Lou S-10 Tee"),
  },
  {
    handle: "incredible-lou-legendary-tee",
    title: "Incredible Lou Legendary Tee",
    price: 0,
    comingSoon: true,
    image: "/merch/incredible-lou-legendary-tee.webp",
    category: "Merch",
    blurb: "In memory of Incredible Lou. His portrait over a classic car, “Legendary” in gold script.",
    externalUrl: reserveUrl("Incredible Lou Legendary Tee"),
  },
  {
    handle: "south-park-holdin-tee",
    title: "South Park Holdin’ Tee",
    price: 0,
    comingSoon: true,
    image: "/merch/south-park-holdin-tee.webp",
    category: "Merch",
    blurb: "South Park, Houston, Texas: the lion-crest gate with a candy-gold Cadillac out front.",
    externalUrl: reserveUrl("South Park Holdin’ Tee"),
  },
  {
    handle: "mob-manuscript-towels",
    title: "Mob Manuscript Towels",
    price: 0,
    comingSoon: true,
    image: "/merch/mob-manuscript-towels.webp",
    category: "Merch",
    blurb: "Black towels stitched with the gold Mob Manuscript crest.",
    externalUrl: reserveUrl("Mob Manuscript Towels"),
  },
  {
    handle: "concert-ticket",
    title: "Concert Ticket",
    price: 50,
    image: ticket.url,
    category: "Tickets",
    blurb: "General admission to a Klondike KAT live show.",
    externalUrl: `${P}/concert-ticket`,
  },
  {
    handle: "festival-pass",
    title: "Festival Pass",
    price: 75,
    image: festival.url,
    category: "Tickets",
    blurb: "Full festival access pass.",
    externalUrl: `${P}/festival-pass`,
  },
  {
    handle: "beats-for-days",
    title: "Beats for Days",
    price: 250,
    image: beats.url,
    category: "Production",
    blurb: "Beat pack produced by Klondike KAT.",
    externalUrl: `${P}/beats-for-days`,
  },
];

/** Ticket listings are held back until a real date, venue, price and refund policy are posted. */
export const SHOW_TICKETS = false;
export const products: Product[] = SHOW_TICKETS ? catalog : catalog.filter((p) => p.category !== "Tickets");

export const productCategories = ["All", "Albums", "Merch", "Production"] as const;

export type Release = {
  title: string;
  year?: string;
  kind: "Album" | "EP" | "Single";
  image: string;
  note: string;
  shopHandle: string;
  cdPrice: number;
};

export const releases: Release[] = [
  {
    title: "Exclusive Diamond Dre Album",
    kind: "Album",
    image: albumDiamondDre.url,
    note: `The current project. ${diamondDre.tracks.length} exclusive singles available individually or as the full album.`,
    shopHandle: diamondDre.handle,
    cdPrice: 23.99,
  },
  {
    title: "The Lyrical Lion",
    kind: "EP",
    image: coverTheLyricalLion.url,
    note: "Home of the classic S.P.C. click record \u201cMurder Script.\u201d",
    shopHandle: "the-lyrical-lion-cd",
    cdPrice: 19.99,
  },
  {
    title: "Mobbin' Muzik Melodies",
    year: "1997",
    kind: "Album",
    image: coverMobbinMuzikMelodies.url,
    note: "Released on Beatbox Records. Production from Icey Hott, Mo' Dangerous, Stro, Richard Johnson and Klondike KAT.",
    shopHandle: "mobbin-muzik-melodies-cd",
    cdPrice: 19.99,
  },
  {
    title: "Biography Of A Made Man",
    year: "1999",
    kind: "Album",
    image: coverBiographyOfAMadeMan.url,
    note: "Another entry in a catalog spanning three decades of Houston underground rap.",
    shopHandle: "biography-of-a-made-man-cd",
    cdPrice: 19.99,
  },
];

export type NewSingle = {
  title: string;
  image: string;
  credit?: string;
  audioUrl?: string;
};

/** The confirmed 12-song Mob Manuscript tracklist, in album order, each with its own single artwork. */
export const newSingles: NewSingle[] = [
  { title: "The Return", image: artTheReturn.url, audioUrl: audioTheReturn.url },
  { title: "Forever", image: artForever.url, audioUrl: audioForever.url },
  { title: "O.G.", image: artOG.url, credit: "feat. Flea of Street Military", audioUrl: audioOG.url },
  { title: "H-Town Swangin\u2019", image: "/singles/h-town-swangin.webp", credit: "feat. Diamond Dre", audioUrl: "/audio/h-town-swangin.mp3" },
  { title: "Gun Smoke", image: artGunSmoke.url, audioUrl: audioGunSmoke.url },
  { title: "Flowrocious", image: artFlowrocious.url, credit: "feat. Joy the Explorer", audioUrl: audioFlowrocious.url },
  { title: "Been Ballin", image: "/singles/been-ballin.webp", credit: "feat. Z-Ro & Sunday Renae", audioUrl: "/audio/been-ballin.mp3" },
  { title: "We Shall Reign", image: artWeShallReign.url, credit: "feat. K-Rino", audioUrl: audioWeShallReign.url },
  { title: "Foolish", image: artFoolish.url, audioUrl: audioFoolish.url },
  { title: "Remember Me", image: artRememberMe.url, credit: "feat. K-Rino", audioUrl: audioRememberMe.url },
  { title: "The Takeover", image: artTakeover.url, credit: "Big Boss Kill \u2019Em All vs BG Capone", audioUrl: audioTheTakeover.url },
  { title: "Ride Like the Wind", image: artRideLikeTheWind.url, audioUrl: "/audio/ride-like-the-wind.mp3" },
];

export type AlbumTrack = {
  title: string;
  /** The song's own single artwork, when it has one. */
  image?: string | undefined;
  credit?: string | undefined;
  /** Set once the recording is uploaded; the row stays marked “Soon” until then. */
  audioUrl?: string | undefined;
};

export const featuredAlbum = {
  title: "Mob Manuscript",
  kind: "Album" as const,
  image: coverMobManuscript.url,
  year: "2026",
  note: "The new full-length from Klondike KAT: twelve songs, with K-Rino, Z-Ro, Diamond Dre, Flea of Street Military, Joy the Explorer and Sunday Renae.",
  /** One entry per song, in order. A row gets its own preview as soon as audioUrl is set. */
  tracks: newSingles.map(({ title, image, credit, audioUrl }): AlbumTrack => ({ title, image, credit, audioUrl })),
  credits: [
    { role: "Mixed by", name: "K Water" },
    { role: "Mixed at", name: "713 Mix House" },
  ],
  /** Set these when the store listings exist; until then the page offers reserve-by-email. */
  formats: [
    { label: "Physical mini-CD", url: undefined as string | undefined },
    { label: "Full album download", url: undefined as string | undefined },
  ],
};

export const singles = [
  "Hold You Down",
  "Back On The Block",
  "Sex Ed",
  "Who Kat",
  "Slippin'",
  "Don't Cha",
  "Everything",
];


/** Watch now: playable here. Coming soon: finished, not posted yet. In production: still being made. */
export type VideoStatus = "watch" | "coming-soon" | "in-production";
export const videoStatusLabel: Record<VideoStatus, string> = {
  watch: "Watch now",
  "coming-soon": "Coming soon",
  "in-production": "In production",
};

export type VideoItem = {
  title: string;
  image: string;
  description: string;
  status: VideoStatus;
  videoUrl?: string;
};

export const videos: VideoItem[] = [
  {
    title: "You Wrong — Main Edit",
    image: youWrongPoster.url,
    description: "The official main edit visual for \u201cYou Wrong.\u201d",
    status: "watch",
    videoUrl: youWrongVideo.url,
  },
  {
    title: "Gun Smoke",
    image: artGunSmoke.url,
    description: "The official video from Mob Manuscript. Finished and on the way.",
    status: "coming-soon",
  },
  {
    title: "We Shall Reign feat. K-Rino",
    image: artWeShallReign.url,
    description: "Filmed October 17 at the 31st anniversary of the Million Man March. Editing in progress.",
    status: "in-production",
  },
  {
    title: "Forever",
    image: artForever.url,
    description: "The footage is shot; the edit is underway.",
    status: "in-production",
  },
  {
    title: "The Takeover",
    image: artTakeover.url,
    description: "About halfway through production.",
    status: "in-production",
  },
];

export type ServiceItem = {
  title: string;
  from: number;
  image: string;
  description: string;
};

export const services: ServiceItem[] = [
  {
    title: "Custom Beat Production",
    from: 200,
    image: cookingUp.url,
    description:
      "An original beat built to your direction \u2014 tempo, key, reference records and all. Twangy guitars, heavy bass and forceful synths are the house sound.",
  },
  {
    title: "Mixing & Mastering",
    from: 150,
    image: studioSession.url,
    description:
      "Full mix and master on your record, handled by an engineer with a thirty-year catalog behind him.",
  },
  {
    title: "Collaboration Session",
    from: 200,
    image: collab.url,
    description:
      "Book studio time with Kat. Verses, hooks, writing, or a full session start to finish.",
  },
];

export type EventItem = {
  title: string;
  venue?: string;
  city?: string;
  detail: string;
  url: string;
};

export const events: EventItem[] = [
  {
    title: "Klondike KAT Live In Concert",
    detail:
      "Registration is open through the official event page. Dates and venue announced there.",
    url: "https://www.klondikekat.com/event-details-registration/klondike-kat-live-in-concert",
  },
];

export const bio = {
  intro:
    "Klondike KAT is a multi-talented artist from the neighborhood of South Park in Houston, TX. He's a genuine lyricist, a marvelous producer and an excellent singer. He has been in the business for more than thirty years and is very well respected. He also holds membership in the legendary South Park Coalition as well as the infamous Killa Klan.",
  paragraphs: [
    "He debuted in 1993 with the Hustler EP. Mobbin' Muzik Melodies is his sophomore effort and it was released in 1997 on Beatbox Records. Production on the album is managed by Icey Hott of Street Military, Mo' Dangerous, Stro, Richard Johnson and Klondike KAT. The beats are assembled with twangy guitars, an ample amount of bass and forceful synths. The array of tracks are soundly mixed and they carry the album especially well.",
    "Kat can deliver his rhymes with an approximate sense of ease. His style is unique and his verses flourish with broad subjects. He possesses a vivid vocabulary and leisurely displays it on every ballad. Along with that, he boldly sings most of the hooks and choruses. Guest appearances are made by members of the Killa Klan and the South Park Coalition, including Pharoah, Icey Hott, Lil' Flea, Burton Boyz, Fakkulty, K-Rino, Dope-E, Point Blank, Ganksta NIP, Ice Lord, PSK-13, A.C. Chill, Blunt, Jam, Big 20 and Felony.",
    "The album also contains two of the most notorious cuts that have ever graced a record. One is an eight minute long anthem of the superior Killa Klan known as \u201cLoc'ed Out Drop Top.\u201d The other is a nine minute long S.P.C. tribute, the next installment to the original \u201cMurder Script.\u201d",
    "All in all the record can simply be justified as a melodic classic. Klondike KAT showcases his capability as a pure artist and he certainly provides the underground with a complete masterpiece.",
    "Klondike KAT is one of the rap pioneers in H-Town and one of the rap legends in Houston. He joined the S.P.C. in 1992, but he was a well respected artist long before that. He is also a member of the Killa Klan alongside Street Military, The Fakkulty, Bam, G-Rapp and Z-Ro. Kat recently became the fourth member of the almighty Wreckless Klan and will be releasing two solo albums, \u201cThe Ultimate Underground\u201d and \u201cThe Takeover.\u201d",
  ],
  closing:
    "With a passion for music that transcends unlimited boundaries, Klondike KAT is on a mission to share his unique sounds with the world. Associated with pioneer underground hip-hop groups Street Military and the South Park Coalition, and having worked with DJ Screw, he continues to showcase his skills as a solo artist.",
};

export const affiliations = [
  "South Park Coalition",
  "Killa Klan",
  "Wreckless Klan",
  "Street Military",
  "DJ Screw",
  "Beatbox Records",
];
