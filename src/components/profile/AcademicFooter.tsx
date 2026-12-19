"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUp, Check, Copy, Download, QrCode, Share2, UserCheck, X } from "lucide-react";
import { academicProfileConfig } from "@/data/academic-profile";
import { SITE_URL } from "@/lib/site-url";

/**
 * Deep-navy academic footer with quick links, Back to Top, Last Updated date,
 * Share / Copy URL, vCard download, and Visiting Card + QR modal.
 */
export function AcademicFooter() {
  const [copied, setCopied] = useState(false);
  const [cardOpen, setCardOpen] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);

  const profileUrl = `${SITE_URL}/profile`;

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(profileUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard errors
    }
  };

  const handleShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: academicProfileConfig.seo.homeTitle,
          text: academicProfileConfig.shortIntro,
          url: profileUrl,
        });
        return;
      } catch {
        // Fallback to copy
      }
    }
    void handleCopyUrl();
  };

  const handleDownloadVCard = () => {
    const vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `FN:${academicProfileConfig.name}`,
      `ORG:${academicProfileConfig.institution}`,
      `TITLE:${academicProfileConfig.degreeShort} | ${academicProfileConfig.position}`,
      `EMAIL;TYPE=INTERNET:${academicProfileConfig.socials.email}`,
      `URL:${profileUrl}`,
      `NOTE:GitHub: ${academicProfileConfig.socials.githubUrl}`,
      "END:VCARD",
    ].join("\r\n");

    const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Rahul_Kumar_IIITL.vcf";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleOpenVisitingCard = async () => {
    setCardOpen(true);
    if (!qrDataUrl) {
      try {
        const QRCode = (await import("qrcode")).default;
        const dataUrl = await QRCode.toDataURL(profileUrl, {
          width: 240,
          margin: 2,
          color: { dark: "#0B132B", light: "#FFFFFF" },
        });
        setQrDataUrl(dataUrl);
      } catch {
        // Ignore QR generation errors
      }
    }
  };

  return (
    <>
      <footer className="mt-auto border-t border-white/10 bg-[#0B132B] py-10 text-slate-300">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#FF7900]/60 bg-[#FF7900]/15 font-mono text-xs font-bold text-[#FF7900]">
                  {academicProfileConfig.shortBrand}
                </span>
                <span className="text-sm font-semibold text-white">
                  {academicProfileConfig.name}
                </span>
              </div>
              <p className="text-xs text-slate-300">
                {academicProfileConfig.degreeShort} •{" "}
                {academicProfileConfig.institutionShort}
              </p>
              <p className="text-[11px] text-slate-400">
                Last updated: {academicProfileConfig.lastUpdated}
              </p>
            </div>

            <nav
              aria-label="Academic Footer Navigation"
              className="flex flex-wrap gap-x-5 gap-y-2 text-xs"
            >
              <Link href="/profile" className="hover:text-[#FF7900]">
                Home
              </Link>
              <Link href="/profile/about" className="hover:text-[#FF7900]">
                About
              </Link>
              <Link href="/profile/research" className="hover:text-[#FF7900]">
                Research
              </Link>
              <Link href="/profile/projects" className="hover:text-[#FF7900]">
                Projects
              </Link>
              <Link href="/profile/blogs" className="hover:text-[#FF7900]">
                Blogs
              </Link>
              <Link href="/profile/gallery" className="hover:text-[#FF7900]">
                Gallery
              </Link>
              <Link href="/profile/contact" className="hover:text-[#FF7900]">
                Contact
              </Link>
              <Link href="/" className="font-semibold text-[#FF7900] hover:underline">
                Portfolio
              </Link>
            </nav>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#FF7900] hover:text-[#FF7900]"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>Share</span>
              </button>
              <button
                type="button"
                onClick={handleCopyUrl}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#FF7900] hover:text-[#FF7900]"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>{copied ? "Copied" : "Copy URL"}</span>
              </button>
              <button
                type="button"
                onClick={handleOpenVisitingCard}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#FF7900] hover:text-[#FF7900]"
              >
                <QrCode className="h-3.5 w-3.5" />
                <span>QR &amp; Card</span>
              </button>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                aria-label="Back to top"
                className="inline-flex items-center gap-1 rounded-lg bg-[#FF7900] px-3 py-1.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-[#ff8e2b]"
              >
                <ArrowUp className="h-3.5 w-3.5" />
                <span>Top</span>
              </button>
            </div>
          </div>
        </div>
      </footer>

      {cardOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Digital Visiting Card and QR Code"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onClick={() => setCardOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-[#FF7900]/40 bg-white p-6 text-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B132B] font-mono text-xs font-bold text-[#FF7900]">
                  {academicProfileConfig.shortBrand}
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#0B132B]">
                    {academicProfileConfig.name}
                  </h3>
                  <p className="text-xs text-slate-600">
                    {academicProfileConfig.degreeShort}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCardOpen(false)}
                aria-label="Close visiting card"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700">
              <p className="font-semibold text-[#0B132B]">
                {academicProfileConfig.institution}
              </p>
              <p className="mt-0.5">{academicProfileConfig.position}</p>
              <p className="mt-1 text-slate-600">
                {academicProfileConfig.socials.email}
              </p>
            </div>

            <div className="mt-4 flex flex-col items-center rounded-xl border border-slate-200 bg-white p-4">
              {qrDataUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={qrDataUrl}
                  alt="QR code linking to Rahul Kumar Academic Profile"
                  className="h-44 w-44"
                />
              ) : (
                <div className="flex h-44 w-44 items-center justify-center text-xs text-slate-400">
                  Generating QR...
                </div>
              )}
              <p className="mt-2 text-[11px] text-slate-500">{profileUrl}</p>
            </div>

            <div className="mt-4 flex gap-2">
              {qrDataUrl && (
                <a
                  href={qrDataUrl}
                  download="Rahul_Kumar_Profile_QR.png"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#0B132B] px-3 py-2 text-xs font-semibold text-white hover:bg-[#172652]"
                >
                  <Download className="h-3.5 w-3.5 text-[#FF7900]" />
                  <span>Save QR</span>
                </a>
              )}
              <button
                type="button"
                onClick={handleDownloadVCard}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#FF7900] px-3 py-2 text-xs font-semibold text-slate-950 hover:bg-[#e56d00]"
              >
                <UserCheck className="h-3.5 w-3.5" />
                <span>Download vCard</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
