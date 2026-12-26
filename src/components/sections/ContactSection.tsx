"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  Check,
  Copy,
  Download,
  Eye,
  Info,
  Mail,
  Send,
} from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { Container } from "@/components/ui/Container";
import { ResumeModal } from "@/components/ui/ResumeModal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  GitHubIcon,
  LeetCodeIcon,
  LinkedInIcon,
} from "@/components/ui/SocialIcons";
import { siteConfig } from "@/data/site";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Contact section with direct email, GitHub, LinkedIn, resume access,
 * and a validated contact form.
 */
export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedNote, setValidatedNote] = useState<string | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.socials.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Ignore clipboard errors
    }
  };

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

    const mailto = `mailto:${encodeURIComponent(
      siteConfig.socials.email
    )}?subject=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(
      `From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`
    )}`;
    window.location.href = mailto;
    setValidatedNote(
      "Form validated. Opening your default email client to send directly—no server-side delivery is simulated."
    );
  };

  return (
    <>
      <section id="contact" className="relative py-14 sm:py-18">
        <Container className="space-y-10">
          <FadeIn>
            <SectionHeading
              eyebrow="Contact"
              title="Get in Touch"
              description="Open to AI/ML engineering roles, full-stack development opportunities, and research collaborations."
            />
          </FadeIn>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Direct Channels & Resume */}
            <FadeIn className="lg:col-span-5" delay={0.05}>
              <div className="glass-panel flex h-full flex-col justify-between space-y-6 rounded-2xl border border-white/10 p-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-white">
                    Direct Channels
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-400">
                    Connect directly via email, GitHub, or LinkedIn, or view and
                    download my resume.
                  </p>

                  <div className="space-y-3 pt-1">
                    <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] p-2 pl-3.5 text-sm text-slate-200 transition-colors hover:border-[#FF7900]/50">
                      <a
                        href={`mailto:${siteConfig.socials.email}`}
                        className="flex min-w-0 flex-1 items-center gap-3 py-1.5 hover:text-white"
                      >
                        <Mail className="h-4 w-4 shrink-0 text-[#FF7900]" />
                        <span className="truncate">{siteConfig.socials.email}</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        title="Copy email address"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-[#FF7900]/60 hover:text-[#FF7900]"
                      >
                        {copiedEmail ? (
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                        <span>{copiedEmail ? "Copied" : "Copy"}</span>
                      </button>
                    </div>

                    <a
                      href={siteConfig.socials.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-3.5 text-sm text-slate-200 transition-colors hover:border-[#FF7900]/50 hover:text-white"
                    >
                      <GitHubIcon className="h-4 w-4 shrink-0 text-[#FF7900]" />
                      <span className="truncate">
                        github.com/rahulbicky
                      </span>
                    </a>

                    <a
                      href={siteConfig.socials.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-3.5 text-sm text-slate-200 transition-colors hover:border-[#FF7900]/50 hover:text-white"
                    >
                      <LinkedInIcon className="h-4 w-4 shrink-0 text-[#FF7900]" />
                      <span className="truncate">
                        linkedin.com/in/rahul-kumar-a50438381
                      </span>
                    </a>

                    <a
                      href={siteConfig.socials.leetcodeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-3.5 text-sm text-slate-200 transition-colors hover:border-[#FF7900]/50 hover:text-white"
                    >
                      <LeetCodeIcon className="h-4 w-4 shrink-0 text-[#FF7900]" />
                      <span className="truncate">
                        leetcode.com/u/rahulbicky_123
                      </span>
                    </a>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#FF7900]/45 bg-[#FF7900]/10 px-4 py-2.5 text-xs font-medium text-white transition-colors hover:border-[#FF7900] hover:bg-[#FF7900]/20"
                  >
                    <Eye className="h-3.5 w-3.5 text-[#FF7900]" />
                    <span>View Resume</span>
                  </button>
                  <a
                    href={siteConfig.resumeUrl}
                    download="Rahul_Kumar_Resume.pdf"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF7900] to-[#FF4D00] px-4 py-2.5 text-xs font-semibold text-slate-950 transition-opacity hover:opacity-90"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>
            </FadeIn>

            {/* Validated Contact Form */}
            <FadeIn className="lg:col-span-7" delay={0.08}>
              <form
                noValidate
                onSubmit={handleSubmit}
                className="glass-panel space-y-4 rounded-2xl border border-white/10 p-6"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-white/10 bg-[#080c16] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#FF7900] focus:outline-none"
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
                      className="block text-xs font-medium text-slate-300"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-white/10 bg-[#080c16] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#FF7900] focus:outline-none"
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
                    className="block text-xs font-medium text-slate-300"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="AI/ML engineering role, project collaboration, or inquiry"
                    className="w-full rounded-xl border border-white/10 bg-[#080c16] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#FF7900] focus:outline-none"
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
                    className="block text-xs font-medium text-slate-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a brief note about your opportunity or project..."
                    className="w-full resize-y rounded-xl border border-white/10 bg-[#080c16] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#FF7900] focus:outline-none"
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
                    className="flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-[#FF7900]/40 bg-[#FF7900]/10 p-3.5 text-xs leading-relaxed text-slate-200"
                  >
                    <div className="flex items-start gap-2.5">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FF7900]" />
                      <span>{validatedNote}</span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#FF7900]/50 bg-[#0B0F19] px-2.5 py-1 text-[11px] font-medium text-white hover:border-[#FF7900] hover:text-[#FF7900]"
                    >
                      {copiedEmail ? (
                        <Check className="h-3 w-3 text-emerald-400" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                      <span>{copiedEmail ? "Email Copied" : "Copy Email"}</span>
                    </button>
                  </div>
                )}

                <div className="pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FF7900] to-[#FF4D00] px-5 py-2.5 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send via Email Client</span>
                  </button>
                </div>
              </form>
            </FadeIn>
          </div>
        </Container>
      </section>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
