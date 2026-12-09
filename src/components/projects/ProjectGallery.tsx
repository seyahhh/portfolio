"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import type { Project, ProjectCategory } from "@/lib/types";
import { cn } from "@/lib/utils";
import { PixelHeart } from "@/components/ui/Pixel";
import { ProjectCard } from "./ProjectCard";

export const CATEGORIES: ProjectCategory[] = [
  "Academic",
  "Web Development",
  "Applications",
  "Real Estate",
  "Photography",
  "AI / Machine Learning",
  "Data Analysis",
  "Productivity",
  "Experimental",
];

type Filter = "All" | ProjectCategory;

export function ProjectGallery({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const reduce = useReducedMotion();

  const counts = useMemo(() => {
    const c = new Map<Filter, number>([["All", projects.length]]);
    CATEGORIES.forEach((cat) => c.set(cat, projects.filter((p) => p.categories.includes(cat)).length));
    return c;
  }, [projects]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (filter !== "All" && !p.categories.includes(filter)) return false;
      if (!q) return true;
      const haystack = [p.title, p.summary, p.role, p.context, ...p.technologies, ...p.categories]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [projects, filter, query]);

  // Only show categories that have at least one project.
  const filters: Filter[] = ["All", ...CATEGORIES.filter((c) => (counts.get(c) ?? 0) > 0)];

  return (
    <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
      {/* Category list — heart bullet marks the active filter */}
      <div className="min-w-0">
        <label htmlFor="project-search" className="sr-only">
          Search projects
        </label>
        <div className="relative mb-6">
          <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-mute" aria-hidden="true" />
          <input
            id="project-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects…"
            className="w-full border border-line bg-ink-2 py-2.5 pl-9 pr-8 font-mono text-sm text-paper placeholder:text-mute/70 focus:border-violet focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-mute hover:text-paper"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <fieldset className="min-w-0">
          <legend className="sr-only">Filter by category</legend>
          <ul className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0">
            {filters.map((f) => {
              const active = filter === f;
              const count = counts.get(f) ?? 0;
              return (
                <li key={f} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setFilter(f)}
                    aria-pressed={active}
                    className={cn(
                      "flex w-full items-center gap-2.5 whitespace-nowrap border px-3 py-2 text-left font-pixel text-[11px] uppercase transition-colors lg:border-0 lg:px-0",
                      active ? "border-violet text-violet-bright" : "border-line text-mute hover:text-paper",
                    )}
                  >
                    <PixelHeart className={cn("h-2.5 w-3 shrink-0", active ? "text-violet" : "opacity-0")} />
                    {f === "All" ? "All projects" : f}
                    <span className="ml-auto pl-2 font-mono text-[10px] text-mute/70">{count}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </fieldset>
      </div>

      <div className="min-w-0">
        <p className="mb-4 font-mono text-xs text-mute" aria-live="polite">
          {results.length} {results.length === 1 ? "project" : "projects"}
          {filter !== "All" && ` in ${filter}`}
          {query && ` matching “${query}”`}
        </p>

        {results.length === 0 ? (
          <div className="grid place-items-center border border-dashed border-line px-6 py-16 text-center">
            <p className="font-pixel text-sm uppercase text-paper">No projects here yet</p>
            <p className="mt-2 max-w-sm text-sm text-mute">
              {query ? "Try a different search term." : "This category is waiting for its first project."}
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter("All");
                setQuery("");
              }}
              className="mt-5 font-pixel text-[11px] uppercase text-lavender underline underline-offset-4 hover:text-violet-bright"
            >
              Show all projects
            </button>
          </div>
        ) : (
          <motion.ul layout={!reduce} className="grid gap-5 sm:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {results.map((p) => (
                <motion.li
                  key={p.slug}
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                >
                  <ProjectCard project={p} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        )}
      </div>
    </div>
  );
}
