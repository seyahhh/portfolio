import { Award, Globe, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";
import { credlyProfileUrl } from "@/data/credentials";
import { hasHref } from "@/lib/utils";
import { CopyEmailButton } from "./EmailTemplates";

const iconFor = (label: string) =>
  label === "GitHub"
    ? GithubIcon
    : label === "LinkedIn"
      ? LinkedinIcon
      : label === "Email"
        ? Mail
        : label === "Credly"
          ? Award
          : Globe;

/** Email, socials, and Credly as large link cards. Email gets a copy button. */
export function ContactLinks() {
  const links = [
    ...(hasHref(profile.email) ? [{ label: "Email", href: `mailto:${profile.email}`, handle: profile.email }] : []),
    ...profile.socials.filter((s) => hasHref(s.href)),
    { label: "Credly", href: credlyProfileUrl, handle: "Verified badges" },
  ];

  return (
    <ul className="space-y-3">
      {links.map((l) => {
        const Icon = iconFor(l.label);
        const external = !l.href.startsWith("mailto:");
        return (
          <li key={l.label} className="flex items-stretch gap-2">
            <a
              href={l.href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex min-w-0 flex-1 items-center gap-4 border border-line bg-ink-2 p-4 transition-colors hover:border-violet"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center bg-violet/15 text-violet-bright">
                <Icon size={18} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block font-pixel text-xs uppercase text-paper">{l.label}</span>
                <span className="block truncate font-mono text-xs text-mute group-hover:text-lavender">
                  {"handle" in l && l.handle ? l.handle : l.href.replace(/^https?:\/\/(www\.)?/, "")}
                </span>
              </span>
            </a>
            {l.label === "Email" && (
              <span className="flex items-center border border-line bg-ink-2 px-2">
                <CopyEmailButton email={profile.email} />
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
