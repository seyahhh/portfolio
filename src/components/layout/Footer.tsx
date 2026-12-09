import { profile } from "@/data/profile";
import { credlyProfileUrl } from "@/data/credentials";
import { hasHref } from "@/lib/utils";
import { MingMingToggle } from "@/components/mascot/MingMing";
import { FxToggle } from "@/components/background/CircuitFilaments";

export function Footer() {
  const links = [
    ...profile.socials.filter((s) => hasHref(s.href)).map(({ label, href }) => ({ label, href })),
    { label: "Credly", href: credlyProfileUrl },
  ];
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-mute sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="font-mono text-xs">
          © {new Date().getFullYear()} {profile.name}. Built with Next.js.
        </p>
        {links.length > 0 && (
          <ul className="flex gap-5 font-pixel text-[11px] uppercase">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="hover:text-lavender">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        )}
        <div className="flex items-center gap-5">
          <FxToggle />
          <MingMingToggle />
          <p className="font-pixel text-[10px] uppercase text-mute/70" aria-hidden="true">
            ▲▲▼▼◀▶◀▶ B A
          </p>
        </div>
      </div>
    </footer>
  );
}
