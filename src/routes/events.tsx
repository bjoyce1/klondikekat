import { createFileRoute } from "@tanstack/react-router";
import { EventsPage } from "@/components/pages/EventsPage";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Live Shows | Klondike KAT" },
      {
        name: "description",
        content:
          "Klondike KAT live shows and appearances. New dates are posted here first, and you can book Kat for your event.",
      },
      { property: "og:title", content: "Live Shows | Klondike KAT" },
      {
        property: "og:description",
        content: "Catch the Lyrical Lion live. New dates are posted here first; book Kat for your event.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EventsPage,
});
