import type { Metadata, Viewport } from "next";
import "@fontsource/silkscreen/400.css";
import "@fontsource/silkscreen/700.css";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { EasterEgg } from "@/components/layout/EasterEgg";
import { PawCursor } from "@/components/layout/PawCursor";
import { MingMing } from "@/components/mascot/MingMing";
import { SecretBunny } from "@/components/mascot/SecretBunny";
import { OpeningScreen, introGateScript } from "@/components/intro/OpeningScreen";
import { getVisibleProjects } from "@/data/projects";
import { credentials } from "@/data/credentials";
import { CircuitFilaments } from "@/components/background/CircuitFilaments";
import { profile } from "@/data/profile";
import { navItems } from "@/data/site";
import { SITE_URL } from "@/lib/siteUrl";


export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${profile.name} — Portfolio`,
    template: `%s · ${profile.shortName}`,
  },
  description: profile.intro,
  openGraph: {
    title: `${profile.name} — Portfolio`,
    description: profile.intro,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#09070d",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Hides the first-visit opening screen before paint for return visitors */}
        <script dangerouslySetInnerHTML={{ __html: introGateScript }} />
        <noscript>
          <style>{"#opening{display:none!important}html{overflow:auto!important}"}</style>
        </noscript>
      </head>
      <body className="grain min-h-screen overflow-x-hidden">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-violet-fill focus:px-4 focus:py-2 focus:font-pixel focus:text-xs focus:text-white"
        >
          Skip to content
        </a>
        <CircuitFilaments />
        <Navbar items={navItems} />
        <main id="main">{children}</main>
        <Footer />
        <EasterEgg />
        <MingMing />
        <SecretBunny />
        <PawCursor />
        <OpeningScreen
          projects={getVisibleProjects().filter((p) => !p.comingSoon).length}
          badges={credentials.length}
        />
        {/* Vercel Web Analytics: page views only, no cookies. Turn it on in the Vercel dashboard. */}
        <Analytics />
      </body>
    </html>
  );
}
