import { createFileRoute } from "@tanstack/react-router";
import { BookingPage } from "@/components/pages/BookingPage";

export const Route = createFileRoute("/booking")({
  head: () => ({
    meta: [
      { title: "Booking, Beats, Mixing & Collabs | Klondike Kat" },
      {
        name: "description",
        content:
          "Book Klondike Kat for shows, custom beat production from $200, mixing and mastering from $150, or a collaboration session from $200.",
      },
      { property: "og:title", content: "Booking, Beats, Mixing & Collabs | Klondike Kat" },
      {
        property: "og:description",
        content: "Custom beats, mixing and mastering, collaboration sessions and live bookings.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BookingPage,
});
