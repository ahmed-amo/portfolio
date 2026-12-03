"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { SITE } from "@/lib/constants";
import Container from "@/components/ui/Container";
import MonoLabel from "@/components/ui/MonoLabel";

/** Why: easy reach, no phone in plain text, env-based EmailJS. */
export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    company: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">(
    "idle"
  );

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
          subject: formData.subject,
          message: formData.message,
        },
        publicKey
      );

      if (result.status === 200) {
        setSubmitStatus("success");
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
          company: "",
        });
        setTimeout(() => setSubmitStatus("idle"), 5000);
      }
    } catch {
      setSubmitStatus("error");
      setTimeout(() => setSubmitStatus("idle"), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section section--invert">
      <Container className="py-16 sm:py-20 lg:py-24">
        <div className="col-full mb-10 sm:mb-14">
          <MonoLabel>06 — Get in touch</MonoLabel>
          <h2 className="display mt-3 text-[clamp(2.5rem,6vw,4.5rem)]">
            Get in touch
          </h2>
          <p className="mt-3 max-w-md text-sm opacity-60">
            Open to AI Engineer and Full-Stack roles. Email or LinkedIn — phone
            is not published here.
          </p>
        </div>

        <div className="col-full grid grid-cols-12 gap-10 lg:gap-16">
          <ul className="col-span-12 space-y-0 border-t border-current/20 md:col-span-5">
            {(
              [
                {
                  label: "Email",
                  value: SITE.email,
                  href: `mailto:${SITE.email}`,
                },
                { label: "GitHub", value: "ahmed-amo", href: SITE.github },
                {
                  label: "LinkedIn",
                  value: SITE.linkedin.startsWith("http")
                    ? "Profile"
                    : SITE.linkedin,
                  href: SITE.linkedin.startsWith("http")
                    ? SITE.linkedin
                    : undefined,
                },
                {
                  label: "Resume",
                  value: "PDF",
                  href: SITE.resumePath,
                  download: true,
                },
              ] as const
            ).map((item) => (
              <li
                key={item.label}
                className="flex items-baseline justify-between gap-4 border-b border-current/20 py-4"
              >
                <MonoLabel className="opacity-45">{item.label}</MonoLabel>
                {item.href ? (
                  <a
                    href={item.href}
                    {...("download" in item && item.download
                      ? { download: true }
                      : {})}
                    {...(item.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="text-sm underline-offset-4 hover:underline"
                  >
                    {item.value}
                  </a>
                ) : (
                  <span className="mono text-xs opacity-45">{item.value}</span>
                )}
              </li>
            ))}
          </ul>

          <form
            onSubmit={handleSubmit}
            className="col-span-12 space-y-4 border border-current p-5 sm:p-6 md:col-span-7"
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

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-2 text-sm">
                <MonoLabel className="opacity-50">Name</MonoLabel>
                <input
                  required
                  name="name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full border border-current/25 bg-transparent px-3 py-2.5 outline-none focus:border-current"
                />
              </label>
              <label className="block space-y-2 text-sm">
                <MonoLabel className="opacity-50">Email</MonoLabel>
                <input
                  required
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full border border-current/25 bg-transparent px-3 py-2.5 outline-none focus:border-current"
                />
              </label>
            </div>

            <label className="block space-y-2 text-sm">
              <MonoLabel className="opacity-50">Subject</MonoLabel>
              <input
                required
                name="subject"
                value={formData.subject}
                onChange={(e) =>
                  setFormData({ ...formData, subject: e.target.value })
                }
                className="w-full border border-current/25 bg-transparent px-3 py-2.5 outline-none focus:border-current"
              />
            </label>

            <label className="block space-y-2 text-sm">
              <MonoLabel className="opacity-50">Message</MonoLabel>
              <textarea
                required
                name="message"
                rows={5}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="w-full resize-none border border-current/25 bg-transparent px-3 py-2.5 outline-none focus:border-current"
              />
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-current px-4 py-3 text-sm font-medium disabled:opacity-50"
              style={{ color: "var(--invert-bg)" }}
            >
              {isSubmitting ? "Sending…" : "Send message"}
            </button>

            {submitStatus === "success" && (
              <p className="text-sm opacity-70">Message sent. I&apos;ll reply soon.</p>
            )}
            {submitStatus === "error" && (
              <p className="text-sm opacity-70">
                Could not send. Email {SITE.email} or set EmailJS keys in{" "}
                <code className="mono text-xs">.env.local</code>.
              </p>
            )}
          </form>
        </div>
      </Container>
    </section>
  );
}
