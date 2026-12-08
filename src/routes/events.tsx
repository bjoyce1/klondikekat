import { createFileRoute } from "@tanstack/react-router";
import { EventsPage } from "@/components/pages/EventsPage";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Live Shows & Tickets | Klondike Kat" },
      {
        name: "description",
        content:
          "Upcoming Klondike Kat live shows and festival appearances. Grab concert tickets and festival passes direct.",
      },
      { property: "og:title", content: "Live Shows & Tickets | Klondike Kat" },
      {
        property: "og:description",
        content: "Catch the Lyrical Lion live. Tickets and festival passes available now.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EventsPage,
});
