import Link from "next/link";
import { ArrowLeft, FolderKanban } from "lucide-react";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#06080f] px-6 text-white">
      <Container className="flex max-w-xl flex-col items-center text-center">
        <div className="glass-panel orange-glow-border w-full space-y-6 rounded-2xl p-8 sm:p-10">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#FF7900]">
            Error 404
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Page Not Found
          </h1>
          <p className="text-sm leading-relaxed text-slate-400">
            The page or project case study you requested does not exist or has
            moved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FF7900] to-[#FF4D00] px-5 py-2.5 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-90"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Home</span>
            </Link>
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#FF7900]/60 hover:text-[#FF7900]"
            >
              <FolderKanban className="h-4 w-4 text-[#FF7900]" />
              <span>View Projects</span>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
