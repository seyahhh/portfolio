import { ArrowRight } from "lucide-react";
import { MORE_BADGE_IDS, sortedCredentials } from "@/data/credentials";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal, Section } from "@/components/ui/Section";
import { BadgeImage } from "@/components/credentials/BadgeImage";

/** How many badges the Home teaser shows. The full cat sheet lives on /credentials. */
const TEASER_COUNT = 6;

const monthYear = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-US", { month: "short", year: "numeric" });

/** Home teaser: the featured certification and a row of recent badges. */
export function Credentials() {
  const all = sortedCredentials();
  const featured = all.find((c) => c.featured);
  const shown = all.filter((c) => !c.featured && !MORE_BADGE_IDS.has(c.id)).slice(0, TEASER_COUNT);
  const certCount = all.filter((c) => c.kind === "Certification").length;

  return (
    <Section
      id="credentials"
      index="05"
      kicker="certifications & badges"
      title="Badge"
      accent="collection"
      intro={`${all.length} badges verified on Credly, including ${certCount} proctored certification${certCount === 1 ? "" : "s"}.`}
    >
      <Reveal>
        <div className="pixel-corners border border-lavender/20 bg-[#17131f]/85 p-6 sm:p-8">
          {featured && (
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <BadgeImage c={featured} size={88} className="shrink-0" />
              <div>
                <p className="font-pixel text-[10px] uppercase tracking-wider text-lavender">★ Proctored certification</p>
                <h3 className="mt-2 text-xl font-bold leading-tight text-paper">{featured.name}</h3>
                <p className="mt-1 font-mono text-xs text-mute">
                  {featured.issuer} · {monthYear(featured.issued)}
                </p>
              </div>
            </div>
          )}
          <ul className="mt-8 grid grid-cols-3 gap-4 border-t border-lavender/15 pt-8 sm:grid-cols-6" aria-label="Recent badges">
            {shown.map((c) => (
              <li key={c.id} className="flex flex-col items-center text-center">
                <BadgeImage c={c} size={64} />
                <span className="mt-2 line-clamp-2 text-[11px] leading-snug text-paper/80">{c.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
      <div className="mt-10">
        <ButtonLink href="/credentials">
          See all {all.length} badges <ArrowRight size={14} />
        </ButtonLink>
      </div>
    </Section>
  );
}
