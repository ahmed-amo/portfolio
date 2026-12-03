"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { SITE } from "@/lib/constants";
import Container from "@/components/ui/Container";
import MonoLabel from "@/components/ui/MonoLabel";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    company: "",
  });
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">(
    "idle"
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${SITE.email}`;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.company) return;

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setSubmitStatus("error");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const result = await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: `Portfolio — ${formData.name}`,
          message: formData.message,
        },
        publicKey
      );

      if (result.status === 200) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", message: "", company: "" });
        setTimeout(() => setSubmitStatus("idle"), 5000);
      }
    } catch {
      setSubmitStatus("error");
      setTimeout(() => setSubmitStatus("idle"), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const links = [
    { label: "GitHub", href: SITE.github, external: true },
    ...(SITE.linkedin.startsWith("http")
      ? [{ label: "LinkedIn", href: SITE.linkedin, external: true }]
      : []),
    { label: "Resume", href: SITE.resumePath, external: false, download: true },
  ];

  return (
    <section id="contact" className="section">
      <Container className="py-20 sm:py-24 lg:py-28">
        <div className="col-full">
          <MonoLabel className="text-faint">06 — Contact</MonoLabel>

          <h2 className="display mt-4 max-w-[12ch] text-[clamp(3rem,10vw,7rem)]">
            Let&apos;s work
          </h2>

          <p className="mt-5 max-w-xl text-base text-muted sm:text-lg">
            Open to Full Stack and ML/AI roles. Prefer email — I reply fast.
          </p>

          {/* Primary email action */}
          <div className="mt-10 flex flex-col gap-3 border-y border-line py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <a
              href={`mailto:${SITE.email}`}
              className="break-all text-xl font-semibold tracking-tight text-fg transition hover:opacity-70 sm:text-2xl lg:text-3xl"
            >
              {SITE.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex w-fit shrink-0 items-center gap-2 border border-fg px-5 py-3 text-sm font-semibold transition hover:bg-fg hover:text-bg"
            >
              {copied ? "Copied" : "Copy email"}
            </button>
          </div>

          {/* Quick links */}
          <div className="mt-6 flex flex-wrap gap-3">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                {...(link.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                {...("download" in link && link.download
                  ? { download: true }
                  : {})}
                className="inline-flex items-center gap-2 bg-fg px-5 py-3 text-sm font-semibold text-bg transition hover:opacity-90"
              >
                {link.label}
                {link.external ? <span aria-hidden>↗</span> : null}
              </a>
            ))}
          </div>

          {/* Compact form */}
          <form
            onSubmit={handleSubmit}
            className="mt-14 grid max-w-3xl gap-0 border border-line"
          >
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={(e) =>
                setFormData({ ...formData, company: e.target.value })
              }
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <div className="grid sm:grid-cols-2">
              <label className="block border-b border-line px-4 py-4 sm:border-r">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                  Name
                </span>
                <input
                  required
                  name="name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Your name"
                  className="mt-2 w-full bg-transparent text-base text-fg outline-none placeholder:text-faint"
                />
              </label>
              <label className="block border-b border-line px-4 py-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                  Email
                </span>
                <input
                  required
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="you@company.com"
                  className="mt-2 w-full bg-transparent text-base text-fg outline-none placeholder:text-faint"
                />
              </label>
            </div>

            <label className="block border-b border-line px-4 py-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                Message
              </span>
              <textarea
                required
                name="message"
                rows={4}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                placeholder="Role, project, or intro…"
                className="mt-2 w-full resize-none bg-transparent text-base text-fg outline-none placeholder:text-faint"
              />
            </label>

            <div className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                {SITE.location} · No phone published
              </p>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 bg-fg px-6 py-3 text-sm font-semibold text-bg disabled:opacity-50"
              >
                {isSubmitting ? "Sending…" : "Send message"}
              </button>
            </div>

            {submitStatus === "success" && (
              <p className="border-t border-line px-4 py-3 text-sm text-muted">
                Sent. I&apos;ll get back to you soon.
              </p>
            )}
            {submitStatus === "error" && (
              <p className="border-t border-line px-4 py-3 text-sm text-muted">
                Couldn&apos;t send the form — email me directly at {SITE.email}.
              </p>
            )}
          </form>
        </div>
      </Container>
    </section>
  );
}
