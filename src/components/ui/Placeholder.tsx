import { cn, isDev } from "@/lib/utils";

/**
 * A clearly labeled "to be supplied" marker. It renders only in development
 * (`npm run dev`), so placeholders can never ship to the live site looking
 * like real content.
 */
export function Placeholder({ label, className }: { label: string; className?: string }) {
  if (!isDev) return null;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 border border-dashed border-volt/70 bg-volt/10 px-2 py-1 font-mono text-[11px] text-volt",
        className,
      )}
    >
      <span className="font-bold">ADD:</span> {label}
    </span>
  );
}

/** Dev-only checklist of missing info for a project or section. */
export function TodoList({ items, className }: { items?: string[]; className?: string }) {
  if (!isDev || !items?.length) return null;
  return (
    <div className={cn("border border-dashed border-volt/60 bg-volt/5 p-4 font-mono text-xs text-volt", className)}>
      <p className="mb-2 font-bold">TO SUPPLY (visible only in dev):</p>
      <ul className="list-inside list-disc space-y-1">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  );
}
