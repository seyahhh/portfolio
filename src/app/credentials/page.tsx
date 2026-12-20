import type { Metadata } from "next";
import { ExternalLink, Mail } from "lucide-react";
import { credentials, credlyProfileUrl } from "@/data/credentials";
import { resumeRequestHref } from "@/data/about";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Section";
import { CredentialsSheet } from "@/components/credentials/CredentialsSheet";
import { MingMingSays } from "@/components/mascot/MingMingSays";

export const metadata: Metadata = {
  title: "Credentials",
  description:
    "Certifications and badges earned by Freesia Mae Masakayan, verified on Credly: AI, data, design, project management, and IT foundations.",
};

/** Counts items by a key, largest first (ties alphabetical). */
function tally(keys: string[]) {
  const m = new Map<string, number>();
  keys.forEach((k) => m.set(k, (m.get(k) ?? 0) + 1));
  return [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

function Bars({ title, rows }: { title: string; rows: [string, number][] }) {
  const max = Math.max(...rows.map(([, n]) => n));
  return (
    <div className="border border-line bg-ink-2/70 p-6">
      <h3 className="font-pixel text-xs uppercase text-paper">{title}</h3>
      <ul className="mt-5 space-y-3">
        {rows.map(([label, n]) => (
          <li key={label}>
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className="text-paper/90">{label}</span>
              <span className="font-mono text-xs text-lavender">{n}</span>
            </div>
            <div className="mt-1.5 h-2 bg-line" aria-hidden="true">
              <div className="h-full bg-violet-fill" style={{ width: `${(n / max) * 100}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CredentialsPage() {
  const issuers = tally(credentials.map((c) => c.issuer.split(",")[0]));
  const years = tally(credentials.map((c) => c.issued.slice(0, 4))).sort((a, b) => b[0].localeCompare(a[0]));
  const skills = tally(credentials.flatMap((c) => c.skills));

  return (
    <div className="pb-24 pt-28 sm:pt-32">
      <MingMingSays line={`${credentials.length} badges. I have zero. rude.`} />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-lavender">
            <span className="text-violet">04</span> {"//"} credentials
          </p>
          <h1 className="font-pixel text-4xl uppercase leading-[1.05] text-paper sm:text-6xl">
            Badge <span className="text-glow text-violet">collection</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-mute sm:text-lg">
            Every certification and badge here is verified on Credly. Each one comes with a cat: pick a field to see which
            ones stay awake, and click a cat for details and a verification link.
          </p>
        </Reveal>

        <section aria-label="Badges" className="mt-12">
          <CredentialsSheet />
        </section>

        <section aria-labelledby="glance" className="mt-20">
          <Reveal>
            <h2 id="glance" className="font-pixel text-lg uppercase text-paper">
              <span className="text-violet">▸</span> At a glance
            </h2>
          </Reveal>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <Reveal className="h-full">
              <Bars title="By issuer" rows={issuers} />
            </Reveal>
            <Reveal className="h-full">
              <Bars title="By year earned" rows={years} />
            </Reveal>
          </div>
          <Reveal className="mt-5">
            <div className="border border-line bg-ink-2/70 p-6">
              <h3 className="font-pixel text-xs uppercase text-paper">
                Skills covered <span className="text-mute">({skills.length})</span>
              </h3>
              <p className="mt-2 text-sm text-mute">From the badges&apos; own skill lists; the number shows how many badges cover it.</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {skills.map(([s, n]) => (
                  <li
                    key={s}
                    className="inline-flex items-center gap-2 border border-lavender/30 bg-lavender/5 px-2.5 py-1 text-xs text-paper/90"
                  >
                    {s}
                    {n > 1 && <span className="font-mono text-[10px] text-lavender">×{n}</span>}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </section>

        <Reveal>
          <div className="mt-20 flex flex-col items-start gap-5 border-t border-line pt-10 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-lg text-paper/90">Need proof for an application? Every badge links to its Credly page.</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={credlyProfileUrl}>
                All on Credly <ExternalLink size={14} />
              </ButtonLink>
              <ButtonLink href={resumeRequestHref} variant="outline">
                <Mail size={14} /> Request resume
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
