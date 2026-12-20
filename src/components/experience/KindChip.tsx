import type { TimelineKind } from "@/lib/types";
import { cn } from "@/lib/utils";

const kindStyle: Record<TimelineKind, string> = {
  Education: "bg-volt text-ink",
  Experience: "bg-violet-fill text-white",
  Leadership: "bg-violet-fill text-white",
  Organization: "bg-lavender text-ink",
  Training: "bg-[#7b8cff] text-ink",
  Certification: "bg-emerald-300 text-ink",
};

/** Small pixel label for a timeline entry's kind. */
export function KindChip({ kind, className }: { kind: TimelineKind; className?: string }) {
  return <span className={cn("px-2 py-0.5 font-pixel text-[9px] uppercase", kindStyle[kind], className)}>{kind}</span>;
}
