import { createFileRoute } from "@tanstack/react-router";
import { BookingPage } from "@/components/pages/BookingPage";

export const Route = createFileRoute("/booking")({
  head: () => ({
    meta: [
      { title: "Booking, Beats, Mixing & Collabs | Klondike KAT" },
      {
        name: "description",
        content:
          "Book Klondike KAT for shows, custom beat production from $200, mixing and mastering from $150, or a collaboration session from $200.",
      },
      { property: "og:title", content: "Booking, Beats, Mixing & Collabs | Klondike KAT" },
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
