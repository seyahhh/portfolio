"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Check, Copy, ExternalLink, Mail } from "lucide-react";
import { contactTemplates, gmailHref, mailtoHref, templateText } from "@/data/contact";
import { cn } from "@/lib/utils";

/** Copies text and briefly confirms; falls back to selecting the text if the clipboard is blocked. */
export function useCopy() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const copy = async (text: string, fallback?: HTMLElement | null) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      if (fallback) {
        const range = document.createRange();
        range.selectNodeContents(fallback);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      }
    }
  };
  useEffect(() => () => window.clearTimeout(timer.current), []);
  return { copied, copy };
}

/** Ready-made emails as tabs; each can be copied, opened in Gmail, or opened in the email app. */
export function EmailTemplates() {
  const [active, setActive] = useState(contactTemplates[0].id);
  const { copied, copy } = useCopy();
  const preRef = useRef<HTMLPreElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();

  // /contact#freelance opens that template directly.
  useEffect(() => {
    const pick = () => {
      const id = window.location.hash.slice(1);
      if (contactTemplates.some((t) => t.id === id)) setActive(id);
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, []);

  const t = contactTemplates.find((x) => x.id === active) ?? contactTemplates[0];
  const i = contactTemplates.indexOf(t);

  const onKey = (e: KeyboardEvent) => {
    const n = contactTemplates.length;
    const to =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? (i + 1) % n
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? (i - 1 + n) % n
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? n - 1
              : -1;
    if (to < 0) return;
    e.preventDefault();
    setActive(contactTemplates[to].id);
    tabRefs.current[to]?.focus();
  };

  return (
    <div className="border border-lavender/20 bg-[#17131f]/85">
      <div role="tablist" aria-label="Email templates" className="grid grid-cols-2 gap-px border-b border-line bg-line sm:grid-cols-4">
        {contactTemplates.map((x, k) => {
          const on = x.id === active;
          return (
            <button
              key={x.id}
              ref={(el) => {
                tabRefs.current[k] = el;
              }}
              role="tab"
              id={`${base}-tab-${x.id}`}
              aria-selected={on}
              aria-controls={`${base}-panel`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(x.id)}
              onKeyDown={onKey}
              className={cn(
                "px-3 py-3 text-left font-pixel text-[10px] uppercase leading-snug transition-colors",
                on ? "bg-violet-fill text-white" : "bg-[#17131f] text-mute hover:bg-[#221a30] hover:text-paper",
              )}
            >
              {x.title}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-tab-${t.id}`} className="p-5 sm:p-6">
        <p className="text-sm text-mute">{t.when}</p>
        <p className="mt-4 font-mono text-xs text-lavender">
          Subject: <span className="text-paper">{t.subject}</span>
        </p>
        <pre
          ref={preRef}
          tabIndex={0}
          aria-label={`Email text: ${t.title}`}
          className="mt-3 max-h-80 overflow-auto whitespace-pre-wrap border border-line bg-ink/80 p-4 font-mono text-[13px] leading-relaxed text-paper/90"
        >
          {t.body}
        </pre>
        <p className="mt-2 font-mono text-[11px] text-mute">Fill in the [brackets] before sending.</p>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => copy(templateText(t), preRef.current)}
            className="inline-flex items-center gap-2 border-2 border-violet-fill bg-violet-fill px-4 py-2.5 font-pixel text-[10px] uppercase text-white shadow-[3px_3px_0_0_#c9b8ff] transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
            {copied ? "Copied!" : "Copy email"}
          </button>
          <a
            href={gmailHref(t)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-2 border-line px-4 py-2.5 font-pixel text-[10px] uppercase text-paper transition-colors hover:border-violet"
          >
            Open in Gmail <ExternalLink size={13} aria-hidden="true" />
          </a>
          <a
            href={mailtoHref(t)}
            className="inline-flex items-center gap-2 border-2 border-line px-4 py-2.5 font-pixel text-[10px] uppercase text-paper transition-colors hover:border-violet"
          >
            <Mail size={13} aria-hidden="true" /> Email app
          </a>
        </div>
        <p className="sr-only" aria-live="polite">
          {copied ? "Email copied to clipboard" : ""}
        </p>
      </div>
    </div>
  );
}

/** The email address with a one-tap copy button. */
export function CopyEmailButton({ email }: { email: string }) {
  const { copied, copy } = useCopy();
  return (
    <button
      type="button"
      onClick={() => copy(email)}
      className="inline-flex items-center gap-1.5 border border-line px-2.5 py-1.5 font-mono text-[11px] text-mute transition-colors hover:border-violet hover:text-paper"
      aria-label={copied ? "Email address copied" : `Copy ${email}`}
    >
      {copied ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}
