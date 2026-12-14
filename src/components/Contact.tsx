"use client";

import { FormEvent, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { SOCIAL_LINKS } from "@/lib/social";
import { FORMSPREE_ENDPOINT } from "@/lib/contact-config";
import { Container, Eyebrow, SectionHeading } from "./ui";

type Status = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const { t } = useLanguage();
  const { contact } = t;
  const [values, setValues] = useState({ name: "", email: "", company: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const usingMailtoFallback = !FORMSPREE_ENDPOINT || FORMSPREE_ENDPOINT.includes("REPLACE_ME");

  const sendViaMailto = () => {
    const subject = encodeURIComponent(`Portfolio contact from ${values.name || ""}`);
    const bodyLines = [
      values.company ? `Company: ${values.company}` : null,
      values.email ? `Email: ${values.email}` : null,
      "",
      values.message,
    ].filter((v) => v !== null);
    const body = encodeURIComponent(bodyLines.join("\n"));
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // Until a real Formspree endpoint is configured, fall back to opening
    // the visitor's email client so the form still works.
    if (!FORMSPREE_ENDPOINT || FORMSPREE_ENDPOINT.includes("REPLACE_ME")) {
      sendViaMailto();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (res.ok) {
        setStatus("success");
        setValues({ name: "", email: "", company: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-surface">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
          <div>
            <Eyebrow label={contact.label} text={contact.heading} />
            <SectionHeading className="mb-6">{contact.heading}</SectionHeading>
            <p className="text-base sm:text-lg text-foreground/70 leading-relaxed mb-10 max-w-md">
              {contact.intro}
            </p>

            <dl className="space-y-4 text-sm">
              <div className="flex gap-3">
                <dt className="text-muted w-28 shrink-0">{contact.basedIn}</dt>
                <dd className="text-foreground/85">{contact.basedInValue}</dd>
              </div>
              <div className="flex gap-3">
                <dt className="text-muted w-28 shrink-0">Email</dt>
                <dd>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-brand hover:text-foreground underline underline-offset-4"
                  >
                    {contact.email}
                  </a>
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="text-muted w-28 shrink-0">{contact.linkedin}</dt>
                <dd>
                  <a
                    href={SOCIAL_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand hover:text-foreground underline underline-offset-4"
                  >
                    linkedin.com/in/doanh-tran-van
                  </a>
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="text-muted w-28 shrink-0">{contact.youtube}</dt>
                <dd>
                  <a
                    href={SOCIAL_LINKS.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand hover:text-foreground underline underline-offset-4"
                  >
                    youtube.com/@brse_master
                  </a>
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="text-muted w-28 shrink-0">{contact.facebook}</dt>
                <dd>
                  <a
                    href={SOCIAL_LINKS.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand hover:text-foreground underline underline-offset-4"
                  >
                    facebook.com
                  </a>
                </dd>
              </div>
            </dl>

            <p className="mt-8 text-xs text-muted">
              {contact.directEmailNote}{" "}
              <a
                href={`mailto:${contact.email}`}
                className="text-brand hover:text-foreground underline underline-offset-4"
              >
                {contact.email}
              </a>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder={contact.form.name}
                value={values.name}
                onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                className="w-full rounded-xl bg-white border border-border px-4 py-3 text-sm text-foreground placeholder-muted focus:outline-none focus:border-brand"
                required
              />
              <input
                type="email"
                placeholder={contact.form.email}
                value={values.email}
                onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                className="w-full rounded-xl bg-white border border-border px-4 py-3 text-sm text-foreground placeholder-muted focus:outline-none focus:border-brand"
                required
              />
            </div>
            <input
              type="text"
              placeholder={contact.form.company}
              value={values.company}
              onChange={(e) => setValues((v) => ({ ...v, company: e.target.value }))}
              className="w-full rounded-xl bg-white border border-border px-4 py-3 text-sm text-foreground placeholder-muted focus:outline-none focus:border-brand"
            />
            <textarea
              placeholder={contact.form.message}
              value={values.message}
              onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
              rows={5}
              className="w-full rounded-xl bg-white border border-border px-4 py-3 text-sm text-foreground placeholder-muted focus:outline-none focus:border-brand"
              required
            />
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center rounded-full bg-brand text-white px-6 py-3 text-sm font-semibold hover:opacity-85 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "sending"
                ? contact.form.sending
                : usingMailtoFallback
                  ? contact.form.sendViaEmailApp
                  : contact.form.submit}
            </button>

            {usingMailtoFallback && <p className="text-xs text-muted">{contact.form.mailtoHint}</p>}

            {status === "success" ? (
              <p className="text-sm text-brand">{contact.form.success}</p>
            ) : null}
            {status === "error" ? (
              <p className="text-sm text-red-600">{contact.form.error}</p>
            ) : null}
          </form>
        </div>
      </Container>
    </section>
  );
}
