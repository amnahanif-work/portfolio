import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import ProfileHeader from "@/components/ProfileHeader";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

const poppins = Poppins({ weight: ["400", "500", "700"], subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Amna Hanif",
    template: "%s | Amna Hanif",
  },
  description:
    "Frontend developer portfolio — React, Next.js, Tailwind CSS. Currently pursuing MS in AI at NUST.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="antialiased">
      <body
        className={poppins.className}
        style={{ background: "var(--bg)", color: "var(--text)" }}
        suppressHydrationWarning
      >
        <ScrollToTop />
        {/* Outer wrapper: max 768px centered, full height, flex column */}
        <div className="max-w-3xl mx-auto min-h-screen flex flex-col px-0 py-8 max-sm:py-0">
          <ProfileHeader />

          {/* Page content — inner 572px centered */}
          <main className="max-w-160 w-full mx-auto px-4 mt-8 grow">
            {children}
          </main>

          <div className="max-w-160 w-full mx-auto px-4">
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
