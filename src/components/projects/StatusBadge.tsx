import type { ProjectStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const styles: Record<ProjectStatus, { cls: string; bars: number }> = {
  Concept: { cls: "text-mute border-mute/40", bars: 1 },
  Planning: { cls: "text-lavender border-lavender/40", bars: 2 },
  "In Progress": { cls: "text-violet-bright border-violet/60", bars: 3 },
  Completed: { cls: "text-emerald-300 border-emerald-300/40", bars: 4 },
};

/** Status chip with a 4-step pixel progress meter. */
export function StatusBadge({ status, className }: { status: ProjectStatus; className?: string }) {
  const s = styles[status];
  return (
    <span
      className={cn("inline-flex items-center gap-2 border px-2 py-1 font-pixel text-[10px] uppercase", s.cls, className)}
    >
      <span className="flex gap-0.5" aria-hidden="true">
        {[1, 2, 3, 4].map((n) => (
          <span key={n} className={cn("h-2 w-1.5", n <= s.bars ? "bg-current" : "bg-current/20")} />
        ))}
      </span>
      {status}
    </span>
  );
}
