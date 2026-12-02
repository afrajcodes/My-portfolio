import type { Metadata, Viewport } from "next";
import Cursor from "@/components/Cursor";
import Dock from "@/components/Dock";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import Sparkles from "@/components/Sparkles";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Ibralebbe Afraj Ahamed | Full-Stack Developer",
    template: "%s | Afraj Ahamed",
  },
  description:
    "Portfolio of Ibralebbe Afraj Ahamed, a full-stack developer building clinic booking, food ordering, profit tracking and e-commerce systems.",
  openGraph: {
    title: "Ibralebbe Afraj Ahamed | Full-Stack Developer",
    description: "Business systems from the database to the interface.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#050b18",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Silkscreen:wght@400;700&family=Space+Grotesk:wght@400;500;600&display=swap"
        />
      </head>
      <body>
        <Sparkles />
        <Cursor />
        <div className="page">
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
        <Dock />
      </body>
    </html>
  );
}
