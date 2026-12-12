import type { CSSProperties, ReactNode } from "react";
import type { TimelineEntry } from "@/lib/types";
import { yearSpan } from "@/lib/timeline";
import { cn } from "@/lib/utils";
import { KindChip } from "./KindChip";

const barColor: Record<string, string> = {
  Leadership: "#8b5cf6",
  Organization: "#c9b8ff",
};

/** Striped fill for the part of a role that is still ahead. */
const future = (color: string): CSSProperties => ({
  backgroundImage: `repeating-linear-gradient(135deg, ${color} 0 4px, transparent 4px 8px)`,
  boxShadow: `inset 0 0 0 1px ${color}`,
});

/**
 * Leadership and organization roles drawn as bars on a shared year scale,
 * so overlapping roles are easy to see. Bars are decorative: each row also
 * prints its period as text.
 */
export function RoleMap({ roles, now = new Date() }: { roles: TimelineEntry[]; now?: Date }) {
  const rows = roles.map((r) => ({ role: r, span: yearSpan(r.period) }));
  const spans = rows.flatMap((r) => (r.span ? [r.span] : []));
  if (!spans.length) return null;

  const min = Math.min(...spans.map((s) => s.start));
  const max = Math.max(...spans.map((s) => s.end));
  const x = (y: number) => ((Math.min(Math.max(y, min), max) - min) / (max - min)) * 100;
  // Position in school years (August to May): December 2026 sits partway through 2026–27.
  const m = now.getMonth();
  const nowYear = m >= 7 ? now.getFullYear() + (m - 7) / 10 : now.getFullYear() - 1 + Math.min((m + 5) / 10, 1);
  const nowX = x(nowYear);
  const ticks = Array.from({ length: max - min + 1 }, (_, i) => min + i);
  const columns = ticks.slice(0, -1);

  const track = (children?: ReactNode) => (
    <div className="relative h-4">
      {ticks.map((t) => (
        <span key={t} aria-hidden="true" className="absolute inset-y-0 w-px bg-line" style={{ left: `${x(t)}%` }} />
      ))}
      {nowYear > min && nowYear < max && (
        <span aria-hidden="true" className="absolute -inset-y-2 w-0.5 bg-volt/70" style={{ left: `${nowX}%` }} />
      )}
      {children}
    </div>
  );

  return (
    <div>
      {/* Year scale */}
      <div className="grid gap-x-8 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]" aria-hidden="true">
        <div className="hidden items-end gap-4 pb-2 font-mono text-[10px] uppercase tracking-widest text-mute sm:flex">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5" style={{ background: barColor.Leadership }} /> Leadership
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5" style={{ background: barColor.Organization }} /> Organization
          </span>
        </div>
        <div className="relative h-11">
          {columns.map((t) => (
            <span
              key={t}
              className={cn(
                "absolute bottom-2 -translate-x-1/2 whitespace-nowrap font-mono text-[10px]",
                nowYear >= t && nowYear < t + 1 ? "text-paper" : "text-mute",
              )}
              style={{ left: `${x(t + 0.5)}%` }}
            >
              {t}–{String(t + 1).slice(2)}
            </span>
          ))}
          {nowYear > min && nowYear < max && (
            <span
              className="absolute -top-1 -translate-x-1/2 bg-volt px-1 font-pixel text-[8px] uppercase leading-4 text-ink"
              style={{ left: `${nowX}%` }}
            >
              now
            </span>
          )}
        </div>
      </div>

      <ul aria-label="Leadership and organization roles" className="divide-y divide-line border-y border-line">
        {rows.map(({ role, span }) => {
          const color = barColor[role.kind] ?? barColor.Organization;
          const left = span ? x(span.start) : 0;
          const doneEnd = span ? x(Math.min(span.end, nowYear)) : 0;
          const end = span ? x(span.end) : 0;
          return (
            <li key={role.id} className="grid items-center gap-x-8 gap-y-3 py-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="font-semibold text-paper">{role.title}</h3>
                  <KindChip kind={role.kind} className="sm:hidden" />
                </div>
                <p className="mt-0.5 font-mono text-xs text-lavender">{role.organization}</p>
                <p className="mt-1 font-mono text-[11px] text-mute">
                  {role.period}
                  {role.description && <span className="text-paper/70"> · {role.description}</span>}
                </p>
              </div>
              {track(
                span && (
                  <>
                    {doneEnd > left && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-0.5"
                        style={{ left: `${left}%`, width: `${doneEnd - left}%`, background: color }}
                      />
                    )}
                    {end > Math.max(doneEnd, left) && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-0.5"
                        style={{
                          left: `${Math.max(doneEnd, left)}%`,
                          width: `${end - Math.max(doneEnd, left)}%`,
                          ...future(color),
                        }}
                      />
                    )}
                  </>
                ),
              )}
            </li>
          );
        })}
      </ul>
      <p className="mt-3 font-mono text-[10px] uppercase tracking-widest text-mute">
        School years · Solid: done · Striped: still ahead
      </p>
    </div>
  );
}
