"use client";

import { formatDayMonth, formatShortDay } from "@/lib/date";

/** Grafik batang sederhana (tanpa library) untuk hitungan per hari. */
export function WeekBars({
  days,
  values,
  target,
  compact = false,
}: {
  days: string[];
  values: number[];
  target: number;
  compact?: boolean;
}) {
  const max = Math.max(target, ...values, 1);
  return (
    <figure>
      <div
        className={`flex items-end gap-1.5 ${compact ? "h-24" : "h-40"}`}
        role="img"
        aria-label={days.map((d, i) => `${formatShortDay(d)}: ${values[i]}`).join(", ")}
      >
        {days.map((d, i) => {
          const v = values[i];
          const reached = v >= target;
          return (
            <div key={d} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
              {!compact && <span className="text-[11px] tabular-nums text-muted">{v}</span>}
              <div
                className={`w-full max-w-10 rounded-t-md ${reached ? "bg-primary" : v > 0 ? "bg-primary/45" : "bg-mint"}`}
                style={{ height: `${Math.max(4, (v / max) * 100)}%` }}
              />
            </div>
          );
        })}
      </div>
      <div className="mt-1.5 flex gap-1.5" aria-hidden="true">
        {days.map((d) => (
          <div key={d} className="flex-1 text-center text-[11px] text-muted">
            {compact ? formatShortDay(d) : (
              <>
                {formatShortDay(d)}
                <br />
                <span className="text-[10px]">{formatDayMonth(d)}</span>
              </>
            )}
          </div>
        ))}
      </div>
    </figure>
  );
}
