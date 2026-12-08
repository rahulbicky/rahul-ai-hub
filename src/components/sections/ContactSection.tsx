"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, Info, Mail, Send } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/data/site";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Contact section with direct configurable channels and a validated contact form
 * that honestly reports delivery status without simulating backend success.
 */
export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedNote, setValidatedNote] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!email.trim() || !EMAIL_REGEX.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!subject.trim() || subject.trim().length < 3) {
      next.subject = "Please enter a subject (at least 3 characters).";
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = "Please enter a message (at least 10 characters).";
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setValidatedNote(null);
      return;
    }

    if (siteConfig.socials.email) {
      const mailto = `mailto:${encodeURIComponent(
        siteConfig.socials.email
      )}?subject=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(
        `From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`
      )}`;
      window.location.href = mailto;
      setValidatedNote(
        "Form validated. Opening your default email client to send directly—no server-side delivery is simulated."
      );
    } else {
      setValidatedNote(
        "Form validated. Backend message delivery is not yet connected, and no email address is configured in src/data/site.ts yet."
      );
    }
  };

  return (
    <section id="contact" className="relative py-14 sm:py-16">
      <Container className="space-y-10">
        <FadeIn>
          <SectionHeading
            eyebrow="Contact"
            title="Get in Touch"
            description="Reach out for AI/ML engineering collaborations, research discussions, or software opportunities."
          />
        </FadeIn>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Direct Channels */}
          <FadeIn className="lg:col-span-5" delay={0.05}>
            <div className="glass-panel flex h-full flex-col justify-between rounded-2xl border border-white/10 p-6 space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">
                  Direct Channels
                </h3>
                <p className="text-sm leading-relaxed text-gray-400">
                  Connect via email, GitHub, or LinkedIn. All profile links are
                  configurable in{" "}
                  <code className="font-mono text-[#FF7900]">
                    src/data/site.ts
                  </code>
                  .
                </p>

                <div className="space-y-3 pt-2">
                  {/* Email */}
                  {siteConfig.socials.email ? (
                    <a
                      href={`mailto:${siteConfig.socials.email}`}
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-3.5 text-sm text-gray-200 transition-colors hover:border-[#FF7900]/50 hover:text-white"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-[#FF7900]" />
                      <span className="truncate">{siteConfig.socials.email}</span>
                    </a>
                  ) : (
                    <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-3.5 text-sm text-gray-400">
                      <Mail className="h-4 w-4 shrink-0 text-[#FF7900]" />
                      <span>Email configurable in src/data/site.ts</span>
                    </div>
                  )}

                  {/* GitHub */}
                  {siteConfig.socials.githubUrl ? (
                    <a
                      href={siteConfig.socials.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-3.5 text-sm text-gray-200 transition-colors hover:border-[#FF7900]/50 hover:text-white"
                    >
                      <GitHubIcon className="h-4 w-4 shrink-0 text-[#FF7900]" />
                      <span className="truncate">
                        {siteConfig.socials.githubUrl}
                      </span>
                    </a>
                  ) : (
                    <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-3.5 text-sm text-gray-400">
                      <GitHubIcon className="h-4 w-4 shrink-0 text-[#FF7900]" />
                      <span>GitHub URL configurable in src/data/site.ts</span>
                    </div>
                  )}

                  {/* LinkedIn */}
                  {siteConfig.socials.linkedinUrl ? (
                    <a
                      href={siteConfig.socials.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-3.5 text-sm text-gray-200 transition-colors hover:border-[#FF7900]/50 hover:text-white"
                    >
                      <LinkedInIcon className="h-4 w-4 shrink-0 text-[#FF7900]" />
                      <span className="truncate">
                        {siteConfig.socials.linkedinUrl}
                      </span>
                    </a>
                  ) : (
                    <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-3.5 text-sm text-gray-400">
                      <LinkedInIcon className="h-4 w-4 shrink-0 text-[#FF7900]" />
                      <span>LinkedIn URL configurable in src/data/site.ts</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Validated Contact Form */}
          <FadeIn className="lg:col-span-7" delay={0.08}>
            <form
              noValidate
              onSubmit={handleSubmit}
              className="glass-panel rounded-2xl border border-white/10 p-6 space-y-4"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-gray-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/10 bg-[#0c0c0f] px-3.5 py-2.5 text-sm text-white placeholder:text-gray-500 focus:border-[#FF7900] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="flex items-center gap-1 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-gray-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-[#0c0c0f] px-3.5 py-2.5 text-sm text-white placeholder:text-gray-500 focus:border-[#FF7900] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="flex items-center gap-1 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-gray-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project collaboration, AI/ML role, or inquiry"
                  className="w-full rounded-xl border border-white/10 bg-[#0c0c0f] px-3.5 py-2.5 text-sm text-white placeholder:text-gray-500 focus:border-[#FF7900] focus:outline-none"
                />
                {errors.subject && (
                  <p className="flex items-center gap-1 text-xs text-red-400">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-gray-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a brief note about your project or inquiry..."
                  className="w-full resize-y rounded-xl border border-white/10 bg-[#0c0c0f] px-3.5 py-2.5 text-sm text-white placeholder:text-gray-500 focus:border-[#FF7900] focus:outline-none"
                />
                {errors.message && (
                  <p className="flex items-center gap-1 text-xs text-red-400">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {validatedNote && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-[#FF7900]/40 bg-[#FF7900]/10 p-3.5 text-xs leading-relaxed text-gray-200"
                >
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FF7900]" />
                  <span>{validatedNote}</span>
                </div>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FF7900] px-5 py-2.5 text-sm font-semibold text-[#080808] shadow-[0_0_24px_rgba(255,121,0,0.32)] transition-all hover:bg-[#ff8c24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]"
                >
                  <Send className="h-4 w-4" />
                  <span>Validate &amp; Prepare Message</span>
                </button>
              </div>
            </form>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
