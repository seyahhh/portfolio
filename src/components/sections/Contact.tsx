import { Award, Mail, Globe } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";
import { credlyProfileUrl } from "@/data/credentials";
import { hasHref } from "@/lib/utils";
import { Reveal, Section } from "@/components/ui/Section";
import { Placeholder } from "@/components/ui/Placeholder";
import { ContactForm } from "./ContactForm";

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

export function Contact() {
  const links = [
    ...(hasHref(profile.email) ? [{ label: "Email", href: `mailto:${profile.email}`, handle: profile.email }] : []),
    ...profile.socials.filter((s) => hasHref(s.href)),
    { label: "Credly", href: credlyProfileUrl, handle: "Verified badges" },
  ];

  return (
    <Section
      id="contact"
      index="07"
      kicker="contact"
      title="Press start to"
      accent="connect"
      intro="Open to internships, collaborations, and conversations about any of the projects above."
      className="bg-ink-2/40"
    >
      <div className="grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <ul className="space-y-3">
            {links.map((l) => {
              const Icon = iconFor(l.label);
              const external = !l.href.startsWith("mailto:");
              return (
                <li key={l.label}>
                  <a
                    href={l.href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-4 border border-line bg-ink-2 p-4 transition-colors hover:border-violet"
                  >
                    <span className="grid h-10 w-10 place-items-center bg-violet/15 text-violet-bright">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-pixel text-xs uppercase text-paper">{l.label}</span>
                      <span className="block font-mono text-xs text-mute group-hover:text-lavender">
                        {"handle" in l && l.handle ? l.handle : l.href.replace(/^https?:\/\/(www\.)?/, "")}
                      </span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
          {links.length === 0 && (
            <div className="space-y-2">
              <Placeholder label="email → profile.email" />
              <br />
              <Placeholder label="LinkedIn / GitHub → profile.socials" />
            </div>
          )}
          <p className="mt-6 text-sm text-mute">Based in {profile.location}.</p>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={0.05}>
          <ContactForm
            endpoint={process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT || ""}
            fallbackEmail={profile.email}
          />
        </Reveal>
      </div>
    </Section>
  );
}
