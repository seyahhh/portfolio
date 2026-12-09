import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Compass, GraduationCap, MapPin } from "lucide-react";
import { about } from "@/data/about";
import { profile } from "@/data/profile";
import { credlyProfileUrl } from "@/data/credentials";
import { hasHref } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/Button";
import { PixelFrame, PixelHeart } from "@/components/ui/Pixel";
import { Placeholder } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/ui/Section";
import { MingMingSays } from "@/components/mascot/MingMingSays";

export const metadata: Metadata = {
  title: "About",
  description: about.intro,
};

export default function AboutPage() {
  const links = [
    ...profile.socials.filter((s) => hasHref(s.href)).map(({ label, href }) => ({ label, href })),
    { label: "Credly", href: credlyProfileUrl },
  ];
  const image = hasHref(about.photo.src) ? about.photo : about.portrait;

  return (
    <div className="pb-24 pt-28 sm:pt-32">
      <MingMingSays line={about.mingmingLine} />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Page header */}
        <Reveal>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-lavender">
            <span className="text-violet">01</span> {"//"} about me
          </p>
          <h1 className="font-pixel text-4xl uppercase leading-[1.05] text-paper sm:text-6xl">
            Hello, I&apos;m <span className="text-glow text-violet">{profile.shortName}</span>
          </h1>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Profile card */}
          <Reveal className="lg:col-span-4">
            <aside aria-label="Profile" className="lg:sticky lg:top-24">
              <PixelFrame>
                <div className="relative aspect-[4/5] overflow-hidden border border-line bg-gradient-to-b from-violet-deep/45 via-ink-2 to-ink-2">
                  <div className="halftone absolute inset-0 text-violet/20" />
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 360px, 90vw"
                    className="object-contain object-bottom"
                  />
                </div>
              </PixelFrame>
              {!hasHref(about.photo.src) && (
                <Placeholder label="real photo → about.photo.src (pixel portrait shows until then)" className="mt-3" />
              )}

              <h2 className="mt-6 text-xl font-semibold text-paper">{profile.name}</h2>
              <p className="mt-1 font-mono text-xs text-mute">BSCS · Intelligent Systems</p>

              <ul className="mt-5 space-y-3 text-sm text-mute">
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

              <ul className="mt-5 flex flex-wrap gap-2">
                {links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block border border-line px-3 py-1.5 font-pixel text-[10px] uppercase text-lavender hover:border-violet"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          </Reveal>

          {/* Story */}
          <div className="space-y-14 lg:col-span-8">
            {/* 1. Intro + 2. Quick facts */}
            <Reveal>
              <p className="text-xl leading-relaxed text-paper/90 sm:text-2xl">{about.intro}</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Quick facts">
                {about.quickFacts.map((f) => (
                  <li key={f.text} className="border border-line bg-ink-2 px-3 py-1.5 text-sm text-paper/85">
                    <span aria-hidden="true">{f.icon}</span> {f.text}
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* 3. What I'm into */}
            <Reveal>
              <h2 className="font-pixel text-sm uppercase tracking-wider text-lavender">What I&apos;m into</h2>
              <ul className="mt-5 grid gap-4 sm:grid-cols-3">
                {about.focus.map((f) => (
                  <li key={f.title} className="flex flex-col border border-line bg-ink-2/70 p-5">
                    <p className="flex items-center gap-2 font-semibold text-paper">
                      <PixelHeart className="h-2.5 w-3 shrink-0 text-violet" />
                      {f.title}
                    </p>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-mute">{f.line}</p>
                    <p className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-pixel text-[10px] uppercase">
                      {f.links.map((l) => (
                        <Link key={l.href} href={l.href} className="text-lavender underline-offset-4 hover:underline">
                          {l.label} →
                        </Link>
                      ))}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* 4. Highlights */}
            <Reveal>
              <h2 className="font-pixel text-sm uppercase tracking-wider text-lavender">Highlights</h2>
              <ol className="mt-5 divide-y divide-line border-y border-line">
                {about.highlights.map((h) => (
                  <li key={h.text}>
                    <Link href={h.href} className="group flex items-baseline gap-4 px-1 py-4 hover:bg-violet/5">
                      <span className="w-20 shrink-0 font-mono text-xs text-lavender">{h.when}</span>
                      <span className="text-paper/90 group-hover:text-paper">{h.text}</span>
                      <span className="ml-auto text-lavender opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </Reveal>

            {/* 5. Where I'm headed + 6. Next step */}
            <Reveal>
              <div className="flex gap-4 border-l-4 border-violet bg-violet/5 p-5">
                <Compass className="mt-1 shrink-0 text-violet" size={20} aria-hidden="true" />
                <div>
                  <h2 className="font-pixel text-xs uppercase tracking-wider text-lavender">Where I&apos;m headed</h2>
                  <p className="mt-2 text-paper/90">{about.headed}</p>
                </div>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                {about.nextSteps.map((s, i) => (
                  <ButtonLink key={s.label} href={s.href} variant={i === 0 ? "primary" : "outline"}>
                    {s.label}
                  </ButtonLink>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
