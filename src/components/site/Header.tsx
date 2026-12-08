import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { usePlayer } from "@/lib/player";
import { Eq } from "@/components/kk/primitives";

export const NAV = [
  { to: "/music", label: "Music" },
  { to: "/podcast", label: "Podcast" },
  { to: "/videos", label: "Videos" },
  { to: "/shop", label: "Shop" },
  { to: "/events", label: "Shows" },
  { to: "/bio", label: "Bio" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const { active, playing } = usePlayer();

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="pt-safe booth sticky top-0 z-50 border-b-2 border-gold">
        <div className="mx-auto flex h-16 max-w-[90rem] items-center gap-6 px-4 sm:px-8 lg:px-12">
          <Link
            to="/"
            className="tap-none group flex min-h-11 items-center gap-3"
            aria-label="Klondike Kat, home"
          >
            <span className="display text-[2rem] leading-none text-gold transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:-rotate-2">
              Klondike Kat
            </span>
            {active && (
              <span className="hidden items-center gap-2 text-red-on-booth sm:flex" title={`Now playing: ${active.title}`}>
                <Eq paused={!playing} />
              </span>
            )}
          </Link>

          <nav aria-label="Main" className="ml-auto hidden items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="display-wide link-draw flex min-h-11 items-center px-3 text-[0.8125rem] text-on-booth transition-colors hover:text-gold"
                activeProps={{ className: "active text-gold" }}
              >
                {item.label}
              </Link>
            ))}
            <Link to="/booking" className="btn btn-red ml-4 min-h-10 px-4 text-[0.8125rem]">
              Book Kat
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="tap-none display-wide ml-auto flex min-h-11 items-center gap-3 px-1 text-sm text-on-booth lg:hidden"
          >
            {open ? "Close" : "Menu"}
            <span className="relative block h-3 w-6" aria-hidden="true">
              <span
                className={`absolute left-0 h-0.5 w-6 bg-gold transition-transform duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 h-0.5 w-6 bg-gold transition-transform duration-300 ${open ? "top-1.5 -rotate-45" : "top-2.5"}`}
              />
            </span>
          </button>
        </div>
      </header>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="booth fixed inset-x-0 top-16 bottom-0 z-[60] overflow-y-auto px-4 pt-6 pb-32 sm:px-8 lg:hidden"
      >
        <ul className="flex flex-col">
          {[{ to: "/", label: "Home" } as const, ...NAV, { to: "/booking", label: "Book Kat" } as const].map(
            (item, i) => (
              <li
                key={item.to}
                className="border-b border-on-booth/15"
                style={{ animation: open ? `kk-menu-in 520ms var(--ease-out-expo) ${i * 40}ms both` : undefined }}
              >
                <Link
                  to={item.to}
                  activeOptions={{ exact: item.to === "/" }}
                  className="display flex min-h-16 items-center justify-between text-[3.25rem] text-on-booth"
                  activeProps={{ className: "text-gold" }}
                >
                  {item.label}
                </Link>
              </li>
            ),
          )}
        </ul>
        <p className="mt-8 text-sm text-on-booth-2">South Park, Houston, TX</p>
      </nav>
      <style>{`@keyframes kk-menu-in{from{opacity:0;transform:translateX(-1.5rem)}to{opacity:1;transform:none}}`}</style>
    </>
  );
}
