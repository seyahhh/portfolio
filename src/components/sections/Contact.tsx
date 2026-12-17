import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { profile } from "@/data/profile";
import { contactTemplates } from "@/data/contact";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal, Section } from "@/components/ui/Section";
import { ContactLinks } from "@/components/contact/ContactLinks";

/** Home teaser: contact links plus shortcuts to the ready-made emails on /contact. */
export function Contact() {
  return (
    <Section
      id="contact"
      index="07"
      kicker="contact"
      title="Press start to"
      accent="connect"
      intro="Open to AI/ML and data roles, freelance projects, and questions about anything I've built."
      className="bg-ink-2/40"
    >
      <div className="grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <ContactLinks />
          <p className="mt-6 text-sm text-mute">Based in {profile.location}.</p>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={0.05}>
          <div className="border border-lavender/20 bg-[#17131f]/85 p-6 sm:p-7">
            <h3 className="font-pixel text-sm uppercase text-paper">Not sure what to write?</h3>
            <p className="mt-2 text-mute">Pick a ready-made email, fill in the brackets, and send it.</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {contactTemplates.map((t) => (
                <li key={t.id}>
                  <Link
                    href={`/contact#${t.id}`}
                    className="group flex h-full flex-col border border-line bg-ink-2 p-4 transition-colors hover:border-violet"
                  >
                    <span className="font-pixel text-[11px] uppercase text-paper group-hover:text-violet-bright">
                      {t.title}
                    </span>
                    <span className="mt-1 text-sm text-mute">{t.when}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <ButtonLink href="/contact">
                Open contact page <ArrowRight size={14} />
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
