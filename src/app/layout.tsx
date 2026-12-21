import type { Metadata } from "next";
import { MotionConfig } from "framer-motion";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/inter/800.css";
import "@fontsource/inter/900.css";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ScrollToTop } from "@/components/ScrollToTop";
import { SmoothScroll } from "@/components/SmoothScroll";
import { AmbientLight } from "@/components/AmbientLight";

const siteUrl = "https://brew-theory-vert.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  verification: { google: "1hFT0cUBzGssCgDmxhXXUPh11gtt11LPEMtUvRHzkBk" },
  title: {
    default: "The Brew Theory: Brewing Experiences. Building Communities.",
    template: "%s | The Brew Theory",
  },
  description:
    "The Brew Theory is a volunteer-led community that partners with cafés across Lucknow to create workshops, game nights, open mics, and networking experiences.",
  keywords: [
    "The Brew Theory",
    "Lucknow events",
    "café events Lucknow",
    "community events Lucknow",
    "open mic Lucknow",
    "networking Lucknow",
  ],
  authors: [{ name: "The Brew Theory" }],
  openGraph: {
    title: "The Brew Theory: Brewing Experiences. Building Communities.",
    description:
      "A volunteer-led community partnering with cafés across Lucknow to create unforgettable events and experiences.",
    url: siteUrl,
    siteName: "The Brew Theory",
    images: [{ url: "/images/logo.png", width: 1024, height: 1024, alt: "The Brew Theory" }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "The Brew Theory: Brewing Experiences. Building Communities.",
    description:
      "A volunteer-led community partnering with cafés across Lucknow to create unforgettable events and experiences.",
    images: ["/images/logo.png"],
  },
  icons: {
    icon: "/images/logo.png",
  },
};

const metaPixelScript = `
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '2243945246486390');
fbq('track', 'PageView');
`;

const metaPixelNoscript = `<img height="1" width="1" style="display:none"
src="https://www.facebook.com/tr?id=2243945246486390&ev=PageView&noscript=1"
/>`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="p:domain_verify" content="204f67cf38d4d7f7b088563c14a5f95f" />
        {/* Meta Pixel Code */}
        <script dangerouslySetInnerHTML={{ __html: metaPixelScript }} />
        <noscript dangerouslySetInnerHTML={{ __html: metaPixelNoscript }} />
        {/* End Meta Pixel Code */}
      </head>
      <body className="antialiased">
        <MotionConfig reducedMotion="user">
          <AmbientLight />
          <SmoothScroll />
          <ScrollProgress />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <ScrollToTop />
        </MotionConfig>
      </body>
    </html>
  );
}
