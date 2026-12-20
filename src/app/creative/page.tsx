import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Camera, Palette } from "lucide-react";
import { profile } from "@/data/profile";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Section";
import { PixelSparkle } from "@/components/ui/Pixel";
import { MingMingSays } from "@/components/mascot/MingMingSays";

export const metadata: Metadata = {
  title: "Creative",
  description: "Photography, photo editing, and design by Freesia Mae Masakayan. Coming soon.",
};

/** What the Creative page will hold once it opens. */
const coming = [
  {
    icon: Camera,
    title: "Photography",
    line: "Event shots from my time as the Semicolon Club photographer, and photos from the productions I've helped manage.",
  },
  {
    icon: Palette,
    title: "Photo editing & design",
    line: "Edits, layouts, posters, and the visual design behind my projects.",
  },
];

export default function CreativePage() {
  return (
    <div className="pb-24 pt-28 sm:pt-32">
      <MingMingSays line="she's still editing. don't rush her." />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-lavender">
            <span className="text-violet">06</span> {"//"} creative
          </p>
          <h1 className="font-pixel text-4xl uppercase leading-[1.05] text-paper sm:text-6xl">
            Side <span className="text-glow text-violet">quests</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-mute sm:text-lg">
            Photography, photo editing, and design: the creative work I do outside code, and the eye I bring back into it.
          </p>
        </Reveal>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="pixel-corners relative mx-auto aspect-square max-w-md overflow-hidden border border-lavender/25 bg-ink-2">
              <Image
                src={profile.photoUrl}
                alt={profile.photoAlt}
                fill
                sizes="(min-width: 1024px) 420px, 90vw"
                className="object-cover"
                priority
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/70 to-transparent p-5 pt-16">
                <p className="font-pixel text-[10px] uppercase tracking-wider text-lavender">Now loading…</p>
              </div>
              <PixelSparkle className="animate-twinkle absolute right-5 top-5 h-8 w-8 text-volt" />
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.05}>
            <div className="border border-dashed border-volt/50 bg-[#17131f]/85 p-6 sm:p-8">
              <p className="inline-block bg-volt px-2 py-1 font-pixel text-[10px] uppercase text-ink">Coming soon</p>
              <h2 className="mt-5 font-pixel text-xl uppercase leading-snug text-paper sm:text-2xl">
                This level is still loading
              </h2>
              <p className="mt-3 leading-relaxed text-mute">
                I&apos;m picking which photos and designs make the cut. Here&apos;s what this page will hold:
              </p>
              <ul className="mt-6 space-y-4">
                {coming.map(({ icon: Icon, title, line }) => (
                  <li key={title} className="flex gap-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center bg-violet/15 text-violet-bright">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-pixel text-xs uppercase text-paper">{title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-mute">{line}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/contact#hello">
                  Ask for a sneak peek <ArrowRight size={14} />
                </ButtonLink>
                <ButtonLink href="/projects" variant="outline">
                  See projects instead
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
