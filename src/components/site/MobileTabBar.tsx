import { Link } from "@tanstack/react-router";
import { CalendarDays, Disc3, Home, Mic2, ShoppingBag } from "lucide-react";

const TABS = [
  { to: "/", label: "Home", icon: Home, exact: true },
  { to: "/music", label: "Music", icon: Disc3, exact: false },
  { to: "/shop", label: "Shop", icon: ShoppingBag, exact: false },
  { to: "/events", label: "Shows", icon: CalendarDays, exact: false },
  { to: "/booking", label: "Book", icon: Mic2, exact: false },
] as const;

export function MobileTabBar() {
  return (
    <nav aria-label="Quick" className="pb-safe booth fixed inset-x-0 bottom-0 z-50 border-t-2 border-gold lg:hidden">
      <ul className="mx-auto flex max-w-md items-stretch justify-between">
        {TABS.map(({ to, label, icon: Icon, exact }) => (
          <li key={to} className="flex-1">
            <Link
              to={to}
              activeOptions={{ exact }}
              className="tap-none flex min-h-[3.75rem] flex-col items-center justify-center gap-1 text-on-booth-2 transition-colors active:text-gold"
              activeProps={{ className: "text-gold" }}
            >
              <Icon className="size-5" strokeWidth={2.25} aria-hidden="true" />
              <span className="display-wide text-[0.6875rem]">{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
