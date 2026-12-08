# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- **Fans of Houston underground rap**: South Park Coalition / Killa Klan / DJ Screw-era listeners, many on phones, arriving from social links, a show, or word of mouth. They want the new music first, then the catalog, merch and shows.
- **Artists and promoters**: people booking Kat for a show, a feature verse, beats, or mixing and mastering. They need services, starting prices and a direct way to reach him.

## Product Purpose
The official home of Klondike Kat, "The Lyrical Lion", a lyricist, producer and singer out of South Park, Houston (debut 1993). The site exists to put his music in front of listeners and turn attention into plays, purchases and booking inquiries.

Success on the home page (confirmed): a first-time visitor **hears or buys the new album, Mob Manuscript**. Everything else (catalog, singles, shop, podcast, shows, booking) supports that.

## Positioning
Thirty-plus years inside the Houston underground: S.P.C. member since 1992, Killa Klan, Wreckless Klan, Street Military associations, work with DJ Screw. A legacy catalog (The Lyrical Lion 1993, Mobbin' Muzik Melodies 1997, Biography Of A Made Man, Diamond Dre) still producing new records (Mob Manuscript, a run of new singles), plus his own podcast, The Lion's Den.

## Operating Context
- Commerce is handled off-site: every buy button links to product pages on the legacy store at www.klondikekat.com. The site previews, then hands off.
- 60-second audio previews of the new singles play on-site.
- Booking goes to klondikekatbooking@gmail.com.
- Project is a Lovable project synced with GitHub (bjoyce1/klondikekat, branch `main`); commits to `main` sync back into Lovable.

## Capabilities and Constraints
- Stack: TanStack Start (React 19), Tailwind v4, `motion`, shadcn/ui, Supabase client present; Lovable's vite config.
- Routes to preserve: `/`, `/music`, `/podcast`, `/videos`, `/shop`, `/shop/$handle`, `/events`, `/bio`, `/booking`.
- Media assets are Lovable-hosted (`/__l5e/assets-v1/...` via `*.asset.json`).
- Mob Manuscript tracklist and audio are not released yet; copy must keep saying so honestly.
- Only one real event exists (registration via the legacy store's event page); no dates or venues are known.

## Brand Commitments
- Name "Klondike Kat", tagline "The Lyrical Lion", lion iconography, South Park / H-Town identity.
- Color family the owner wants kept: black, gold, red. Wants **more contrast and less darkness overall**.
- Must not feel: gaudy or ornate (gold filigree frames, fake luxury), clean or corporate (startup look that loses the street edge), gimmicky (motion that buries the music or buy buttons), or slow on phones.
- Wants a proper hero, scroll-driven motion and real interaction on every page.

## Evidence on Hand
- Real photos of Kat: Cadillac sunset promo shot (`src/assets/hero-lowrider.png`, confirmed for the hero), red-hat car photo (`kat-alt.jpg`), studio smoke photo (`studio-session.jpg`), three-men seated (`collab.jpg`), The Lyrical Lion stage cover (`hero-portrait.jpg`).
- Likely stock, do not present as Kat: `cooking-up.jpg` (young DJ), `festival.jpg` (pink concert).
- Cover art: Mob Manuscript, The Lyrical Lion, Mobbin' Muzik Melodies, Biography Of A Made Man, Diamond Dre, and 11 new single covers with audio.
- Video: "You Wrong (Main Edit)". Podcast: The Lion's Den artwork and a preview MP3.
- Merch photos: SPC hoodie, long-sleeve tee, cap.
- No testimonials, press quotes, streaming numbers or tour dates exist. Do not invent them.

## Product Principles
1. The music comes first: every page gets a visitor to a play or a buy in one move.
2. Legacy is the proof: the 1993-to-now timeline is the claim no newcomer can make.
3. Honest hand-offs: say clearly when a purchase leaves for the store, and when something is "coming soon".
4. Houston, not generic luxury: identity comes from South Park, the S.P.C., car culture and the lion, not from gold ornament.
5. Fast on a phone: motion serves the music and never costs a fan the play.

## Accessibility & Inclusion
WCAG 2.2 AA contrast on text; full reduced-motion treatment; keyboard-operable audio controls.
