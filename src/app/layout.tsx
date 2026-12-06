import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_JP, Noto_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { LocaleProvider } from "@/lib/i18n";
import { Analytics } from "@vercel/analytics/next";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";
import { GlobalStarfield } from "@/components/GlobalStarfield";
import { defaultDescription, person, siteUrl } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoJp = Noto_Sans_JP({
  variable: "--font-noto-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const notoArabic = Noto_Sans_Arabic({
  variable: "--font-noto-ar",
  subsets: ["arabic"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Mahmoud Adel | AWS-Certified IT & Infrastructure Professional",
  description: defaultDescription,
  keywords: [
    "Mahmoud Adel",
    "Mahmoud Adel Ibrahim",
    "AWS Cloud Practitioner",
    "Cloud Infrastructure",
    "Infrastructure Engineer",
    "IT Support",
    "Windows Troubleshooting",
    "Backup and Recovery",
    "NAS",
    "VPN",
    "Business Continuity",
    "Workflow Automation",
    "DTP",
    "Multilingual DTP",
    "Arabic",
    "Japanese",
    "English",
    "Tokyo",
  ],
  authors: [{ name: "Mahmoud Adel Ibrahim" }],
  creator: "Mahmoud Adel Ibrahim",
  publisher: "Mahmoud Adel Ibrahim",
  category: "portfolio",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Mahmoud Adel | AWS-Certified IT & Infrastructure Professional",
    description: defaultDescription,
    url: siteUrl,
    siteName: "Mahmoud Adel",
    type: "website",
    locale: "en_US",
    alternateLocale: ["ar_EG", "ja_JP"],
    images: [
      {
        url: "/og-cloud-stack-v1.png",
        width: 1200,
        height: 630,
        alt: "Mahmoud Adel — aspiring cloud engineer focused on systems, cloud, and automation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mahmoud Adel | AWS-Certified IT & Infrastructure Professional",
    description: defaultDescription,
    images: ["/og-cloud-stack-v1.png"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Mahmoud Adel",
      description: defaultDescription,
      inLanguage: ["en", "ar", "ja"],
      publisher: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profile`,
      url: siteUrl,
      name: "Mahmoud Adel | AWS-Certified IT & Infrastructure Professional",
      description: defaultDescription,
      inLanguage: ["en", "ar", "ja"],
      about: { "@id": `${siteUrl}/#person` },
      mainEntity: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: person.name,
      alternateName: person.alternateName,
      url: siteUrl,
      image: person.image,
      email: person.email,
      jobTitle: person.jobTitle,
      description: defaultDescription,
      worksFor: { "@type": "Organization", name: "SHAMS Co., Ltd." },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Tokyo",
        addressCountry: "JP",
      },
      nationality: { "@type": "Country", name: "Egypt" },
      knowsLanguage: person.knowsLanguage,
      knowsAbout: person.knowsAbout,
      sameAs: person.sameAs,
      hasOccupation: {
        "@type": "Occupation",
        name: "IT Support and Infrastructure Professional",
        occupationLocation: {
          "@type": "City",
          name: "Tokyo",
        },
        skills: person.knowsAbout,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      dir="ltr"
      className={`${geistSans.variable} ${geistMono.variable} ${notoJp.variable} ${notoArabic.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-black" suppressHydrationWarning>
        <GlobalStarfield />
        <div className="site-content min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
          <LocaleProvider>{children}</LocaleProvider>
          {process.env.ENABLE_PUBLIC_ANALYTICS === "1" && (process.env.ANALYTICS_SALT?.trim().length ?? 0) >= 32 && <AnalyticsTracker />}
          {process.env.ENABLE_VERCEL_ANALYTICS === "1" && <Analytics />}
        </div>
      </body>
    </html>
  );
}
