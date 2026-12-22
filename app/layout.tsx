import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/app/components/themeProvider";
import Navbar from "@/app/components/navbar";
import Footer from "@/app/components/footer";
import { NAME, ROLE } from "@/app/lib/data";
import { PORTFOLIO_URL } from "@/app/lib/constants";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

const description =
  "Full Stack AI Engineer with 3+ years of experience building scalable production systems and AI agent workflows in TypeScript, Node.js, NestJS, React, PostgreSQL and Redis.";

export const metadata: Metadata = {
  metadataBase: new URL(PORTFOLIO_URL),
  title: { default: `${NAME} — ${ROLE}`, template: `%s · ${NAME}` },
  description,
  authors: [{ name: NAME, url: PORTFOLIO_URL }],
  openGraph: {
    title: `${NAME} — ${ROLE}`,
    description,
    url: PORTFOLIO_URL,
    siteName: NAME,
    type: "website",
  },
  twitter: { card: "summary_large_image", title: `${NAME} — ${ROLE}`, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfaf7" },
    { media: "(prefers-color-scheme: dark)", color: "#16181c" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${jetbrains.variable}`}>
      <body className="min-h-screen flex flex-col">
        <ThemeProvider>
          <TooltipProvider>
            <Navbar />
            <div className="flex-1 overflow-x-clip">{children}</div>
            <Footer />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
