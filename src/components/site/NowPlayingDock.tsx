import { SkipForward, X } from "lucide-react";
import { usePlayer } from "@/lib/player";
import { previewTime } from "@/lib/music-catalog";
import { Eq, PlayGlyph } from "@/components/kk/primitives";

/** The site-wide listening station: keeps the preview playing while you browse. */
export function NowPlayingDock() {
  const { active, playing, pending, elapsed, duration, error, queue, toggle, seek, next, close } = usePlayer();
  if (!active) return null;
  const pct = duration ? (elapsed / duration) * 100 : 0;

  return (
    <div
      role="region"
      aria-label="Now playing"
      className="booth fixed inset-x-0 z-40 border-t-2 border-red"
      style={{ bottom: "var(--tab-h)", animation: "kk-dock-in 480ms var(--ease-out-expo) both" }}
    >
      <div className="relative mx-auto flex h-[4.5rem] max-w-[90rem] items-center gap-3 px-3 sm:gap-5 sm:px-8 lg:px-12">
        <img src={active.image} alt="" className="size-12 shrink-0 object-cover" width={48} height={48} />
        <div className="min-w-0 flex-1">
          <p className="display-wide flex items-center gap-2 text-[0.6875rem] text-red-on-booth">
            {error ? "Preview unavailable" : playing ? <><Eq /> Now playing</> : pending ? "Loading" : "Paused"}
          </p>
          <p className="display truncate text-[1.6rem] leading-none text-on-booth">{active.title}</p>
          {active.credit && <p className="truncate text-xs text-on-booth-2">{active.credit}</p>}
        </div>

        <label className="hidden min-w-0 flex-[1.4] items-center gap-3 md:flex">
          <span className="sr-only">Seek preview</span>
          <span className="tabular text-xs text-on-booth-2">{previewTime(elapsed)}</span>
          <input
            type="range"
            min={0}
            max={duration}
            step={0.1}
            value={elapsed}
            onChange={(e) => seek(Number(e.target.value))}
            className="kk-range h-1.5 w-full cursor-pointer appearance-none"
            style={{ "--pct": `${pct}%` } as React.CSSProperties}
          />
          <span className="tabular text-xs text-on-booth-2">{previewTime(duration)}</span>
        </label>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => toggle(active)}
            aria-label={playing ? `Pause ${active.title}` : `Play ${active.title}`}
            className="tap-none flex size-12 items-center justify-center rounded-full bg-red text-white transition-transform active:scale-95"
          >
            <PlayGlyph playing={playing || pending} />
          </button>
          {queue.length > 1 && (
            <button
              type="button"
              onClick={next}
              aria-label="Next preview"
              className="tap-none flex size-11 items-center justify-center text-on-booth transition-colors hover:text-gold"
            >
              <SkipForward className="size-5" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={close}
            aria-label="Close player"
            className="tap-none flex size-11 items-center justify-center text-on-booth-2 transition-colors hover:text-gold"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-0.5 origin-left bg-gold md:hidden"
          style={{ transform: `scaleX(${pct / 100})` }}
        />
      </div>
      <style>{`
        @keyframes kk-dock-in{from{transform:translateY(100%)}to{transform:none}}
        .kk-range{background:linear-gradient(90deg,var(--gold) var(--pct),rgb(241 239 234 / .2) var(--pct));border-radius:0}
        .kk-range::-webkit-slider-thumb{appearance:none;width:14px;height:14px;border-radius:999px;background:var(--gold);border:2px solid var(--ink)}
        .kk-range::-moz-range-thumb{width:14px;height:14px;border-radius:999px;background:var(--gold);border:2px solid var(--ink)}
      `}</style>
    </div>
  );
}
