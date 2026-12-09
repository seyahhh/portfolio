import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { about } from "@/data/about";
import { profile } from "@/data/profile";
import { hasHref } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal, Section } from "@/components/ui/Section";

/** Short About teaser on Home. The full story lives on /about. */
export function About() {
  const image = hasHref(about.photo.src) ? about.photo : about.portrait;
  return (
    <Section id="about" index="01" kicker="about me" title="Hello, I'm" accent={profile.shortName}>
      <Reveal>
        <div className="grid items-center gap-8 sm:grid-cols-[160px_1fr] lg:grid-cols-[200px_1fr] lg:gap-12">
          <div className="relative mx-auto aspect-square w-40 overflow-hidden rounded-full border-2 border-violet bg-gradient-to-b from-violet-deep/50 to-ink-3 lg:w-[200px]">
            <Image src={image.src} alt={image.alt} fill sizes="200px" className="object-cover object-top" />
          </div>
          <div>
            <p className="max-w-3xl text-xl leading-relaxed text-paper/90">{about.intro}</p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Quick facts">
              {about.quickFacts.map((f) => (
                <li key={f.text} className="border border-line bg-ink-2 px-3 py-1.5 text-sm text-paper/85">
                  <span aria-hidden="true">{f.icon}</span> {f.text}
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <ButtonLink href="/about">
                More about me <ArrowRight size={14} />
              </ButtonLink>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
