import { Suspense, type ReactNode } from "react";
import { AskRahulAI } from "@/components/chat/AskRahulAI";
import { AcademicFooter } from "@/components/profile/AcademicFooter";
import { AcademicNavbar } from "@/components/profile/AcademicNavbar";
import { AcademicThemeProvider } from "@/components/profile/AcademicThemeProvider";

export default function AcademicProfileLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <AcademicThemeProvider>
      <Suspense fallback={<div className="h-16 bg-[#0B132B]" />}>
        <AcademicNavbar />
      </Suspense>
      <main className="flex-1">{children}</main>
      <AcademicFooter />
      <AskRahulAI />
    </AcademicThemeProvider>
  );
}
