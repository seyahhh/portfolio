import Image from "next/image";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Deterministic pseudo-random generator so each project gets a stable pattern. */
function seeded(slug: string) {
  let h = 2166136261;
  for (let i = 0; i < slug.length; i++) h = Math.imul(h ^ slug.charCodeAt(i), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

/**
 * Shows the project's cover image when one is set (pixel art stays crisp when
 * scaled up). Otherwise draws a generated pixel-art cover.
 */
export function ProjectCover({ project, className, priority }: { project: Project; className?: string; priority?: boolean }) {
  if (project.thumbnail) {
    return (
      <div className={cn("relative overflow-hidden bg-ink-3", className)}>
        <Image
          src={project.thumbnail.src}
          alt={project.thumbnail.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 [image-rendering:pixelated] group-hover:scale-[1.03] motion-reduce:transition-none"
          priority={priority}
        />
      </div>
    );
  }

  const rand = seeded(project.slug);
  const cols = 24;
  const rows = 14;
  const cells: { x: number; y: number; o: number }[] = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      // density increases toward the bottom-right, like a dithered gradient
      const bias = (x / cols) * 0.5 + (y / rows) * 0.5;
      if (rand() < bias * 0.55) cells.push({ x, y, o: 0.25 + rand() * 0.75 });
    }
  }

  return (
    <div className={cn("relative overflow-hidden bg-ink-2", className)} aria-hidden="true">
      <svg viewBox={`0 0 ${cols} ${rows}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full" shapeRendering="crispEdges">
        <defs>
          <linearGradient id={`g-${project.slug}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8b5cf6" />
            <stop offset="1" stopColor="#c9b8ff" />
          </linearGradient>
        </defs>
        {cells.map((c, i) => (
          <rect key={i} x={c.x} y={c.y} width={0.82} height={0.82} fill={`url(#g-${project.slug})`} opacity={c.o} />
        ))}
      </svg>
      <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-transparent to-transparent" />
      {/* Oversized monogram instead of a fake screenshot */}
      <span className="absolute -bottom-[0.18em] right-3 font-pixel text-[7rem] font-bold leading-none text-paper/10">
        {project.comingSoon ? "?" : project.title.charAt(0)}
      </span>
    </div>
  );
}
