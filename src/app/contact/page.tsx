import type { Metadata } from "next";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { bookingUrl, timezoneNote } from "@/data/contact";
import { hasHref } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Section";
import { ContactLinks } from "@/components/contact/ContactLinks";
import { EmailTemplates } from "@/components/contact/EmailTemplates";
import { MingMingSays } from "@/components/mascot/MingMingSays";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Email Freesia Mae Masakayan about AI/ML and data roles, freelance projects, or her resume. Ready-made emails you can copy or open in Gmail.",
};

export default function ContactPage() {
  return (
    <div className="pb-24 pt-28 sm:pt-32">
      <MingMingSays line="send her an email. I'll guard the inbox." />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-lavender">
            <span className="text-violet">08</span> {"//"} contact
          </p>
          <h1 className="font-pixel text-4xl uppercase leading-[1.05] text-paper sm:text-6xl">
            Press start to <span className="text-glow text-violet">connect</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-mute sm:text-lg">
            Open to AI/ML and data roles, freelance projects, and questions about anything I&apos;ve built. Email is the
            fastest way to reach me.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 className="font-pixel text-lg uppercase text-paper">
              <span className="text-violet">▸</span> Reach me
            </h2>
            <div className="mt-6">
              <ContactLinks />
            </div>
            <ul className="mt-6 space-y-2 text-sm text-mute">
              <li className="flex items-center gap-2">
                <MapPin size={15} className="text-lavender" aria-hidden="true" /> {profile.location}
              </li>
              <li className="flex items-center gap-2">
                <Clock size={15} className="text-lavender" aria-hidden="true" /> {timezoneNote}
              </li>
            </ul>
            {hasHref(bookingUrl) && (
              <div className="mt-6">
                <ButtonLink href={bookingUrl}>
                  <CalendarDays size={14} /> Book a call
                </ButtonLink>
              </div>
            )}
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.05}>
            <h2 id="templates" className="scroll-mt-28 font-pixel text-lg uppercase text-paper">
              <span className="text-violet">▸</span> Pick an email to start
            </h2>
            <p className="mt-3 text-mute">
              Not sure what to write? Choose one, fill in the brackets, and send it from Gmail or your email app.
            </p>
            <div className="mt-6">
              <EmailTemplates />
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
