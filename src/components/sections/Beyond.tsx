import Image from "next/image";
import Link from "next/link";
import { AppWindow, Calendar, Camera, FlaskConical, Home, ImageIcon, Palette, Trophy } from "lucide-react";
import { beyondItems } from "@/data/beyond";
import { projects } from "@/data/projects";
import type { BeyondItem } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal, Section } from "@/components/ui/Section";
import { PixelSparkle } from "@/components/ui/Pixel";

const icons: Record<BeyondItem["icon"], typeof Camera> = {
  camera: Camera,
  image: ImageIcon,
  palette: Palette,
  home: Home,
  app: AppWindow,
  calendar: Calendar,
  flask: FlaskConical,
  trophy: Trophy,
};

export function Beyond() {
  return (
    <Section
      id="beyond"
      index="06"
      kicker="beyond technology"
      title="Side"
      accent="quests"
      intro="The things I do when I'm not writing code, and the ones that sneak back into it."
      className="overflow-hidden"
    >
      {/* Editorial oversized background word */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 top-10 select-none font-pixel text-[22vw] font-bold leading-none text-violet/[0.05] before:content-['LIFE'] lg:text-[16rem]"
      />

      <div className="grid gap-5 md:grid-cols-6">
        {beyondItems.map((item, i) => {
          const Icon = icons[item.icon];
          // First card spans wider for an editorial, asymmetric layout
          const span = i === 0 ? "md:col-span-4 md:row-span-2" : i < 3 ? "md:col-span-2" : "md:col-span-3";
          const related = item.relatedProjects
            ?.map((slug) => projects.find((p) => p.slug === slug && !p.draft))
            .filter(Boolean);
          return (
            <Reveal key={item.id} delay={i * 0.04} className={span}>
              <article
                className={cn(
                  "relative flex h-full flex-col overflow-hidden border border-line bg-ink-2 p-6 transition-colors hover:border-lavender/60",
                  i === 0 && "min-h-[320px] bg-gradient-to-br from-violet-deep/30 via-ink-2 to-ink-2",
                )}
              >
                {i === 0 && (
                  <>
                    <div className="halftone absolute inset-y-0 right-0 w-1/2 text-lavender/15 [mask-image:linear-gradient(to_left,black,transparent)]" />
                    <PixelSparkle className="animate-twinkle absolute right-8 top-8 h-10 w-10 text-lavender" />
                  </>
                )}
                <Icon size={i === 0 ? 28 : 20} className="relative text-violet-bright" aria-hidden="true" />
                <h3 className={cn("relative mt-4 font-pixel uppercase text-paper", i === 0 ? "text-3xl" : "text-base")}>
                  {item.title}
                </h3>
                <p className={cn("relative mt-3 leading-relaxed text-mute", i === 0 ? "max-w-md text-base" : "text-sm")}>
                  {item.description}
                </p>

                {item.images && item.images.length > 0 && (
                  <div className="relative mt-5 grid grid-cols-3 gap-2">
                    {item.images.slice(0, 3).map((img) => (
                      <div key={img.src} className="relative aspect-square overflow-hidden border border-line">
                        <Image src={img.src} alt={img.alt} fill sizes="200px" className="object-cover" />
                      </div>
                    ))}
                  </div>
                )}

                {related && related.length > 0 && (
                  <p className="relative mt-auto pt-4 font-pixel text-[10px] uppercase text-lavender">
                    See:{" "}
                    {related.map((p) => (
                      <Link key={p!.slug} href={`/projects/${p!.slug}`} className="underline underline-offset-4 hover:text-violet-bright">
                        {p!.title}
                      </Link>
                    ))}
                  </p>
                )}
              </article>
            </Reveal>
          );
        })}
      </div>
      <div className="relative mt-10">
        <ButtonLink href="/creative">
          Visit the Creative page <ArrowRight size={14} />
        </ButtonLink>
      </div>
    </Section>
  );
}
