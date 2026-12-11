import type { Metadata, Viewport } from "next";
import { EB_Garamond, Caveat } from "next/font/google";
import { site } from "@/data/content";
import "./globals.css";

const garamond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
  variable: "--font-garamond",
  display: "swap",
});
const caveat = Caveat({ subsets: ["latin"], weight: ["500"], variable: "--font-caveat", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | ${site.role}`,
  description: site.description,
  openGraph: { title: site.name, description: site.description, images: ["/photos/leo/nepweds-com-np-155-1600.webp"], type: "website" },
};

export const viewport: Viewport = { themeColor: "#F4EEE1", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${garamond.variable} ${caveat.variable} is-loading`} suppressHydrationWarning>
      <head>
        {/* Without JavaScript there is no preloader. */}
        <noscript>
          <style>{`.pl{display:none!important}html.is-loading,html.is-loading body{overflow:auto!important}.is-loading .hero *{animation-play-state:running!important}.rv,.tx,.pop{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
