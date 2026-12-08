import Link from "next/link";
import { notes, notesEnabled } from "@/data/notes";
import { formatDate } from "@/lib/utils";
import { Section } from "@/components/ui/Section";

/** Renders nothing until src/data/notes.ts has at least one post. */
export function NotesTeaser() {
  if (!notesEnabled) return null;
  const latest = [...notes].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  return (
    <Section id="notes" index="05.5" kicker="notes" title="Dev" accent="log">
      <ul className="grid gap-5 md:grid-cols-3">
        {latest.map((n) => (
          <li key={n.slug} className="border border-line bg-ink-2 p-5 hover:border-violet">
            <p className="font-mono text-xs text-mute">{formatDate(n.date)}</p>
            <h3 className="mt-2 font-semibold text-paper">
              <Link href={`/notes#${n.slug}`} className="hover:text-lavender">
                {n.title}
              </Link>
            </h3>
            <p className="mt-2 text-sm text-mute">{n.summary}</p>
          </li>
        ))}
      </ul>
      <Link href="/notes" className="mt-8 inline-block font-pixel text-xs uppercase text-lavender underline underline-offset-4">
        All notes →
      </Link>
    </Section>
  );
}
