import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { notes, notesEnabled } from "@/data/notes";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Notes" };

export default function NotesPage() {
  if (!notesEnabled) notFound();
  const sorted = [...notes].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-32 sm:px-8">
      <h1 className="font-pixel text-4xl uppercase text-paper">
        Dev <span className="text-violet">log</span>
      </h1>
      <div className="mt-14 space-y-16">
        {sorted.map((n) => (
          <article key={n.slug} id={n.slug} className="scroll-mt-24 border-t border-line pt-8">
            <p className="font-mono text-xs text-mute">
              {formatDate(n.date)} · {n.tags.join(", ")}
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-paper">{n.title}</h2>
            <div className="mt-5 space-y-4 leading-relaxed text-paper/85">
              {n.body.split(/\n\s*\n/).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
