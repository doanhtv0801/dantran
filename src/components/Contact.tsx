"use client";

import { FormEvent, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { SOCIAL_LINKS } from "@/lib/social";
import { Container, Eyebrow, SectionHeading } from "./ui";

export default function Contact() {
  const { t } = useLanguage();
  const { contact } = t;
  const [values, setValues] = useState({ name: "", email: "", company: "", message: "" });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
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

  return (
    <section id="contact" className="py-20 sm:py-28 bg-foreground text-background">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
          <div>
            <Eyebrow label={contact.label} text={contact.heading} dark />
            <SectionHeading dark className="mb-6">
              {contact.heading}
            </SectionHeading>
            <p className="text-base sm:text-lg text-white/70 leading-relaxed mb-10 max-w-md">
              {contact.intro}
            </p>

            <dl className="space-y-4 text-sm">
              <div className="flex gap-3">
                <dt className="text-white/40 w-28 shrink-0">{contact.basedIn}</dt>
                <dd className="text-white/85">{contact.basedInValue}</dd>
              </div>
              <div className="flex gap-3">
                <dt className="text-white/40 w-28 shrink-0">Email</dt>
                <dd>
                  <a href={`mailto:${contact.email}`} className="text-white/85 hover:text-white underline underline-offset-4">
                    {contact.email}
                  </a>
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="text-white/40 w-28 shrink-0">{contact.linkedin}</dt>
                <dd>
                  <a
                    href={SOCIAL_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/85 hover:text-white underline underline-offset-4"
                  >
                    linkedin.com/in/doanh-tran-van
                  </a>
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="text-white/40 w-28 shrink-0">{contact.youtube}</dt>
                <dd>
                  <a
                    href={SOCIAL_LINKS.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/85 hover:text-white underline underline-offset-4"
                  >
                    youtube.com/@brse_master
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder={contact.form.name}
                value={values.name}
                onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-white/40"
                required
              />
              <input
                type="email"
                placeholder={contact.form.email}
                value={values.email}
                onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-white/40"
                required
              />
            </div>
            <input
              type="text"
              placeholder={contact.form.company}
              value={values.company}
              onChange={(e) => setValues((v) => ({ ...v, company: e.target.value }))}
              className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-white/40"
            />
            <textarea
              placeholder={contact.form.message}
              value={values.message}
              onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
              rows={5}
              className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-white/40"
              required
            />
            <button
              type="submit"
              className="inline-flex items-center rounded-full bg-white text-foreground px-6 py-3 text-sm font-semibold hover:opacity-85 transition-opacity"
            >
              {contact.form.submit}
            </button>
          </form>
        </div>
      </Container>
    </section>
  );
}
