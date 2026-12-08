import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Download, Mail, User } from "lucide-react";
import { profile } from "@/data/profile";
import { getFeaturedProject } from "@/data/projects";
import { hasHref } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/Button";
import { DialogBox, PixelFrame, PixelSparkle, RegMark } from "@/components/ui/Pixel";
import { PixelAvatar } from "@/components/ui/PixelAvatar";
import { StatusBadge } from "@/components/projects/StatusBadge";
import { Placeholder } from "@/components/ui/Placeholder";

export function Hero() {
  const featured = getFeaturedProject();
  const [first, ...rest] = profile.name.split(" ");
  const year = new Date().getFullYear();

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-24 sm:pt-28">
      {/* Background: cobalt → ink fade with a halftone dot field (editorial reference) */}
      {/* Mostly transparent so the interactive background shows through */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-cobalt/[0.07] to-transparent" />
      <div className="halftone halftone-fade absolute inset-x-0 top-40 -z-10 h-[620px] text-cobalt/35" />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* ── Editorial wordmark block ───────────────────────────── */}
        <div className="relative">
          <RegMark className="absolute -left-2 -top-3 hidden h-4 w-4 text-emerald-400/70 sm:block" />
          <RegMark className="absolute left-[38%] -top-3 hidden h-4 w-4 text-rose-400/60 sm:block" />

          <div className="relative inline-block max-w-full bg-volt px-3 pt-2 pb-1 text-ink sm:px-5">
            <p className="whitespace-nowrap leading-none" aria-hidden="true">
              <span className="font-pixel text-[11.5vw] font-bold tracking-tighter sm:text-[min(9.5vw,7.5rem)]">
                {first}
              </span>
              <span className="ml-2 font-mono text-[8.5vw] font-extralight italic tracking-tight sm:text-[min(7vw,5.5rem)]">
                {rest.join(" ").split(" ")[0] ?? ""}.
              </span>
            </p>
          </div>
          <div className="flex flex-wrap items-start gap-3">
            <span className="bg-volt px-3 py-1 font-pixel text-2xl text-ink sm:text-3xl" aria-hidden="true">
              <b>{String(year).slice(0, 2)}</b>
              <span className="font-mono font-light">{String(year).slice(2)}</span>
            </span>
            <p className="mt-1 max-w-xs font-mono text-xs italic leading-snug text-ink sm:text-sm">
              <span className="bg-volt px-1 box-decoration-clone">
                Selected work in <b>AI, apps, design &amp; photography</b>
              </span>
            </p>
          </div>
        </div>

        {/* ── Main hero grid ─────────────────────────────────────── */}
        <div className="mt-12 grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-lavender caret">
              {profile.name} · CS student
            </p>
            <h1 id="hero-title" className="font-pixel text-4xl leading-[1.05] uppercase text-paper sm:text-6xl">
              Building ideas into <span className="text-violet text-glow">meaningful</span> digital experiences.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-mute">{profile.intro}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="#projects">
                Explore my projects <ArrowDown size={14} />
              </ButtonLink>
              <ButtonLink href="#about" variant="outline">
                <User size={14} /> About me
              </ButtonLink>
              <ButtonLink href="#contact" variant="outline">
                <Mail size={14} /> Contact me
              </ButtonLink>
              {hasHref(profile.resumeUrl) ? (
                <ButtonLink href={profile.resumeUrl} variant="ghost" download>
                  <Download size={14} /> Download resume
                </ButtonLink>
              ) : (
                <Placeholder label="resume PDF → profile.resumeUrl (button appears automatically)" className="self-center" />
              )}
            </div>
          </div>

          {/* Avatar column */}
          <div className="relative lg:col-span-5">
            <PixelSparkle className="animate-twinkle absolute -left-2 top-6 h-10 w-10 text-[#7b8cff]" />
            <PixelSparkle className="animate-twinkle absolute right-2 -top-4 h-7 w-7 text-lavender [animation-delay:1.2s]" />
            <PixelFrame className="mx-auto max-w-sm">
              <div className="relative aspect-square overflow-hidden border border-line bg-gradient-to-b from-violet-deep/40 via-ink-2 to-ink">
                <div className="halftone absolute inset-0 text-violet/25" />
                {/* soft purple "portal" glow behind the character, a nod to the pixel reference */}
                <div className="absolute left-1/2 top-[12%] h-[80%] w-[62%] -translate-x-1/2 bg-violet/30 blur-3xl" />
                {hasHref(profile.photoUrl) ? (
                  <>
                    <Image
                      src={profile.photoUrl}
                      alt={profile.photoAlt}
                      fill
                      priority
                      sizes="(min-width: 1024px) 384px, 90vw"
                      className="object-cover"
                    />
                    {/* editorial treatment: violet tint + halftone dots + bottom fade */}
                    <div className="absolute inset-0 bg-gradient-to-t from-violet-deep/50 via-transparent to-cobalt/20 mix-blend-color" />
                    <div className="halftone absolute inset-0 text-ink/40 [mask-image:linear-gradient(to_top,black,transparent_55%)]" />
                  </>
                ) : (
                  <PixelAvatar className="animate-float relative mx-auto mt-[10%] w-[78%] drop-shadow-[0_12px_0_rgba(0,0,0,0.35)]" />
                )}
              </div>
            </PixelFrame>
            <DialogBox className="relative z-10 mx-auto -mt-6 flex max-w-[20rem] items-center gap-3">
              <PixelAvatar className="h-9 w-9 shrink-0" title="" />
              <span>{profile.currentStatus}</span>
            </DialogBox>
          </div>
        </div>

        {/* ── Featured project strip (framed, like the pixel reference's product rail) ── */}
        {featured && (
          <PixelFrame className="mt-20 mb-8">
            <Link
              href={`/projects/${featured.slug}`}
              className="group grid gap-6 border border-line bg-ink-2/80 p-5 backdrop-blur transition-colors hover:border-violet sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-6"
            >
              <span className="font-pixel text-[10px] uppercase tracking-widest text-volt">★ Featured</span>
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="font-pixel text-xl uppercase text-paper">{featured.title}</h2>
                  <StatusBadge status={featured.status} />
                </div>
                <p className="mt-2 max-w-2xl text-sm text-mute">{featured.summary}</p>
              </div>
              <span className="inline-flex items-center gap-2 font-pixel text-xs uppercase text-lavender group-hover:text-violet-bright">
                View case study <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          </PixelFrame>
        )}
      </div>
    </section>
  );
}
