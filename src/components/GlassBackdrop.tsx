import { useMemo } from "react";

/**
 * Fine ruled line grid faded radially towards its edges, matching Liquid Glass UI's
 * backdrop convention so clear refractive glass has crisp geometry to bend.
 */
export function FineGrid({
  cols = 15,
  rows = 9,
  className = "",
}: {
  cols?: number;
  rows?: number;
  className?: string;
}) {
  const cells = useMemo(() => {
    const out: number[] = [];
    for (let i = 0; i < cols * rows; i++) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const distance = Math.hypot(
        (col - (cols - 1) / 2) / (cols / 2),
        (row - (rows - 1) / 2) / (rows / 2),
      );
      out.push(Math.min(1, Math.max(0, (1 - distance) / 0.48)));
    }
    return out;
  }, [cols, rows]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute -z-10 grid select-none ${className}`}
      style={{ gridTemplateColumns: `repeat(${cols}, 40px)` }}
    >
      {cells.map((opacity, i) => (
        <span key={i} className="relative size-10" style={{ opacity }}>
          <span className="absolute inset-x-0 top-0 h-px bg-black/[0.08] dark:bg-white/[0.09]" />
          <span className="absolute inset-y-0 left-0 w-px bg-black/[0.08] dark:bg-white/[0.09]" />
        </span>
      ))}
    </div>
  );
}

/** Soft editorial color discs placed behind glass surfaces so rim mirroring picks up warm tones. */
export function AmbientGlow({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-20 overflow-hidden ${className}`}
    >
      <span className="absolute -top-24 right-8 size-72 rounded-full bg-[#ad422c]/18 blur-3xl dark:bg-[#efa18b]/16" />
      <span className="absolute -bottom-24 left-12 size-64 rounded-full bg-amber-500/12 blur-3xl dark:bg-amber-400/10" />
      <span className="absolute top-1/3 left-1/2 size-56 -translate-x-1/2 rounded-full bg-sky-500/10 blur-3xl dark:bg-sky-400/10" />
    </div>
  );
}
