import Image from "next/image";
import { GraduationCap, MapPin, Compass } from "lucide-react";
import { profile } from "@/data/profile";
import { hasHref } from "@/lib/utils";
import { Reveal, Section } from "@/components/ui/Section";
import { PixelAvatar } from "@/components/ui/PixelAvatar";
import { PixelHeart } from "@/components/ui/Pixel";
import { Placeholder } from "@/components/ui/Placeholder";

export function About() {
  const socials = profile.socials.filter((s) => hasHref(s.href));
  return (
    <Section
      id="about"
      index="01"
      kicker="about me"
      title="Hello, I'm"
      accent={profile.shortName}
    >
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Profile card, in the spirit of a developer profile page */}
        <Reveal className="lg:col-span-4">
          <aside className="border border-line bg-ink-2 p-6" aria-label="Profile summary">
            <div className="mx-auto grid h-36 w-36 place-items-center overflow-hidden rounded-full border-2 border-violet bg-gradient-to-b from-violet-deep/50 to-ink-3">
              {hasHref(profile.photoUrl) ? (
                <Image
                  src={profile.photoUrl}
                  alt={profile.photoAlt}
                  width={144}
                  height={144}
                  className="h-full w-full object-cover"
                />
              ) : (
                <PixelAvatar className="mt-6 w-28" />
              )}
            </div>
            <h3 className="mt-5 text-center text-xl font-semibold text-paper">{profile.name}</h3>
            <p className="mt-1 text-center font-mono text-xs text-mute">BSCS · Intelligent Systems</p>

            <ul className="mt-6 space-y-3 text-sm text-mute">
              <li className="flex gap-3">
                <GraduationCap size={16} className="mt-0.5 shrink-0 text-lavender" aria-hidden="true" />
                <span>
                  {profile.education.school}
                  <span className="block text-xs text-mute/80">{profile.education.detail}</span>
                </span>
              </li>
              <li className="flex gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-lavender" aria-hidden="true" />
                {profile.location}
              </li>
            </ul>

            <dl className="mt-6 grid grid-cols-2 gap-px border border-line bg-line">
              {profile.quickFacts.map((f) => (
                <div key={f.label} className="bg-ink-2 p-3">
                  <dt className="font-pixel text-[9px] uppercase tracking-wider text-mute">{f.label}</dt>
                  <dd className="mt-1 text-sm text-paper">{f.value}</dd>
                </div>
              ))}
            </dl>

            {socials.length > 0 ? (
              <ul className="mt-6 flex flex-wrap gap-2">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block border border-line px-3 py-1.5 font-pixel text-[10px] uppercase text-lavender hover:border-violet"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <Placeholder label="LinkedIn / GitHub URLs → profile.socials" className="mt-6" />
            )}
          </aside>
        </Reveal>

        <div className="space-y-10 lg:col-span-8">
          <Reveal delay={0.05}>
            <div className="space-y-5 text-lg leading-relaxed text-paper/90">
              {profile.about.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid gap-6 sm:grid-cols-2">
              <InterestList title="What I work on" items={profile.interests.professional} />
              <InterestList title="Off the clock" items={profile.interests.personal} />
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="flex gap-4 border-l-4 border-violet bg-violet/5 p-5">
              <Compass className="mt-1 shrink-0 text-violet" size={20} aria-hidden="true" />
              <div>
                <h3 className="font-pixel text-xs uppercase tracking-wider text-lavender">Where I&apos;m headed</h3>
                <p className="mt-2 text-paper/90">{profile.careerDirection}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

function InterestList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="border border-line bg-ink-2/60 p-5">
      <h3 className="font-pixel text-xs uppercase tracking-wider text-lavender">{title}</h3>
      <ul className="mt-4 space-y-2.5">
        {items.map((i) => (
          <li key={i} className="flex items-center gap-3 text-sm text-paper/90">
            <PixelHeart className="h-2.5 w-3 shrink-0 text-violet" />
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}
