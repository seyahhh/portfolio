"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import { PixelHeart } from "@/components/ui/Pixel";

export interface NavItem {
  id: string;
  label: string;
  /** Set for items that have their own page, e.g. "/about". */
  page?: string;
}

/** Nav items are passed from the server so hidden sections (e.g. Notes) drop out. */
export function Navbar({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const onHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view (home page only). Page items
  // count too, since Home keeps a short teaser section for each of them.
  useEffect(() => {
    if (!onHome) return;
    const els = items
      .map((i) => document.getElementById(i.id))
      .filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [items, onHome]);

  // Close the mobile menu on Escape and lock background scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const href = (item: NavItem) => item.page ?? (onHome ? `#${item.id}` : `/#${item.id}`);
  // Page items stay lit on their sub-pages too (e.g. Projects on /projects/checkmuna).
  const onItemPage = (item: NavItem) =>
    !!item.page && (pathname === item.page || pathname.startsWith(`${item.page}/`));
  const isActive = (item: NavItem) => onItemPage(item) || (onHome && active === item.id);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-200",
        scrolled || open ? "border-b border-line bg-ink/85 backdrop-blur-md" : "border-b border-transparent",
      )}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label={`${profile.name}, home`}>
          <span className="grid h-8 w-8 place-items-center bg-violet-fill font-pixel text-sm font-bold text-white shadow-[2px_2px_0_0_var(--color-lavender)]">
            {profile.initials}
          </span>
          <span className="font-pixel text-sm tracking-wider text-paper uppercase">{profile.shortName}</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={href(item)}
                aria-current={onItemPage(item) ? (pathname === item.page ? "page" : "true") : isActive(item) ? "location" : undefined}
                className={cn(
                  "px-3 py-2 font-pixel text-[11px] uppercase tracking-wider transition-colors",
                  isActive(item) ? "text-violet-bright" : "text-mute hover:text-lavender",
                )}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* LV / HP style status chip — LV is the actual year level. */}
        <div
          className="hidden items-center gap-3 border border-line px-3 py-1.5 font-pixel text-[10px] uppercase text-paper sm:flex"
          title="Year level 4, BS Computer Science"
        >
          <span>LV 4</span>
          <span className="flex items-center gap-1.5 text-mute">
            CS
            <span className="block h-2 w-10 bg-line">
              <span className="block h-full w-[80%] bg-violet-fill" />
            </span>
            IS
          </span>
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center border border-line text-paper lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-ink lg:hidden">
          <ul className="mx-auto max-w-6xl space-y-1 px-5 py-6">
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={href(item)}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 py-3 font-pixel text-lg uppercase text-paper hover:text-violet-bright"
                >
                  <PixelHeart className="h-3 w-3 text-violet" />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
