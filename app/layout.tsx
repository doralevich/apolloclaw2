import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import RootShell from "@/components/layout/RootShell";
import { Toaster } from "sonner";
import PageViewTracker from "@/components/GoogleAnalytics";
import CookieConsent from "@/components/CookieConsent";
import BookCallTracking from "@/components/BookCallTracking";
import AdVisitTracking from "@/components/AdVisitTracking";
import { OG_IMAGES, ORG_ID, ORG_REF, PERSON_ID, PERSON_REF, CANONICAL_DESCRIPTION, DISAMBIGUATION } from "@/lib/seo";
import { PHONE_DASHED } from "@/config/contact";
import { OPENAI_PIXEL_SNIPPET } from "@/lib/openai-pixel";

// The GA4 property the site actually reports into.
//
// G-54RFVNJSSN is the measurement id in the gtag snippet GA showed David on Oct 27, 2026, when
// the property he watches reported "Google tag isn't detected". The constant had been switched
// to G-4ZR38XGEME on Oct 6 on the belief that it was the apolloclaw.ai stream, and since then the
// tag fired correctly into a stream nobody was looking at, for the second time. The id in this
// constant must be the one GA Admin > Data streams shows for the property David opens; when the
// snippet GA offers and this constant disagree, the snippet wins. One constant feeds both the
// loader and the config call so the two can never diverge.
const GA_MEASUREMENT_ID = "G-54RFVNJSSN";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

// New brand headline font (site rebuild, Phase 1: nav + homepage only). Loaded sitewide via
// next/font so it's available immediately, but only APPLIED in the new Navbar/homepage for
// now via the `font-heading` utility below, every other page keeps rendering `font-display`
// as Inter until the rebuild reaches them, so this doesn't reskin untouched pages.
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://apolloclaw.ai"),
  // The SEO brief's rules (Donna, Oct 9 2026; David said yes): a title is 50 to 60 characters,
  // one primary phrase, the brand once at the end, spelled "Apollo Claw" rather than the
  // bracketed wordmark, which reads as noise in a search result. A description is 140 to 160
  // characters with a reason to click. The suffix was "| Apollo Claw AI Consulting", which on a
  // blog post whose own title already ended in the brand put it there twice.
  // The default matches the home page (app/page.tsx), David's final call on Oct 19 2026.
  title: {
    default: "Custom AI Agents Built for Your Business | Apollo Claw",
    template: "%s | Apollo Claw",
  },
  // The canonical sentence (lib/seo.ts), AEO brief Dec 19, 2026.
  description: CANONICAL_DESCRIPTION,
  keywords: [
    "AI consulting firm",
    "AI consulting company",
    "AI strategy consulting",
    "AI implementation for business",
    "AI consulting for enterprise",
    "AI consulting for universities",
    "AI consulting for organizations",
    "AI consulting for small business",
    "AI consulting for mid-market",
    "AI agent implementation",
    "AI automation consulting",
    "enterprise AI consulting",
    "AI consulting firm New York",
    "AI consulting Long Island",
    "AI consulting NYC",
    "custom AI agents for business",
    "AI strategy for executives",
    "AI consulting for healthcare",
    "AI consulting for legal firms",
    "AI consulting for insurance",
    "AI consulting for real estate",
    "business AI integration",
    "AI digital employee",
    "fractional Chief AI Officer",
  ],
  openGraph: {
    siteName: "Apollo Claw",
    type: "website",
    locale: "en_US",
    url: "https://apolloclaw.ai",
    images: OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    site: "@apolloclaw",
  },
  alternates: {
    canonical: "https://apolloclaw.ai",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// The business, once. This used to be three separate top-level blocks (Organization,
// ProfessionalService, LocalBusiness) with two different names, the same address typed three
// times, and a list of "places served" that included "Universities and Colleges" and "Enterprise
// Organizations", which are customers rather than places. Twelve pages then added their own
// inline Organization as `provider`. A crawler saw up to fifteen organizations per page and had
// to guess which was real (the SEO brief, Donna, Oct 9 2026).
//
// ProfessionalService is a LocalBusiness is an Organization in schema.org, so one node with that
// type carries everything the three said. It has an @id (lib/seo.ts ORG_ID) and every other
// page's structured data points at it with ORG_REF instead of restating it. The WebSite node
// names the publisher the same way.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": ORG_ID,
      name: "Apollo Claw",
      alternateName: "Apollo Claw AI Consulting",
      url: "https://apolloclaw.ai",
      logo: {
        "@type": "ImageObject",
        url: "https://apolloclaw.ai/og-image.png",
        width: 1200,
        height: 630,
      },
      image: "https://apolloclaw.ai/og-image.png",
      description: CANONICAL_DESCRIPTION,
      disambiguatingDescription: DISAMBIGUATION,
      serviceType: "AI Strategy and Implementation",
      // No priceRange: it read as "$$$$" in search results, which says "expensive" and
      // nothing else (the SEO brief's follow-up, Oct 19 2026). Checked again Oct 27 2026.
      telephone: PHONE_DASHED,
      email: "hello@apolloclaw.ai",
      address: {
        "@type": "PostalAddress",
        streetAddress: "69 Roslyn Road",
        addressLocality: "Roslyn Heights",
        addressRegion: "NY",
        postalCode: "11577",
        addressCountry: "US",
      },
      geo: {
        "@type": "GeoCoordinates",
        // Same pin as designsbydaveo.com for the same address (David confirmed Nov 14 2026).
        // Was 40.7998, -73.651.
        latitude: 40.7799,
        longitude: -73.6465,
      },
      // The Apollo Claw AI Consulting Google Business Profile, David's share link of Nov 14 2026.
      // It is a Google redirect that does not resolve to a canonical maps URL from the build
      // environment, so it is used as given; swap in the maps/place URL if David has one.
      hasMap: "https://share.google/sUIIUP3FJ8Bje10qJ",
      areaServed: [
        { "@type": "Country", name: "United States" },
        { "@type": "Place", name: "Long Island, NY" },
        { "@type": "AdministrativeArea", name: "Nassau County, NY" },
        { "@type": "AdministrativeArea", name: "Suffolk County, NY" },
        { "@type": "City", name: "New York City" },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: PHONE_DASHED,
        email: "hello@apolloclaw.ai",
        url: "https://apolloclaw.ai/contact",
      },
      founder: PERSON_REF,
      // Profiles that exist. Crunchbase added Oct 27 2026 from David's URL. The share.google
      // link came out Dec 21, 2026 (AEO brief): a Google redirect is not a profile, and hasMap
      // above already carries it. GoodFirms and Clutch are confirmed live and listed. Wikidata,
      // Composio and G2 go in the day their URLs are confirmed live; none can be checked from
      // the build environment, and LinkedIn refuses automated requests, so its 404 to curl is
      // not proof either way.
      sameAs: [
        "https://www.linkedin.com/company/apollo-claw/",
        "https://www.crunchbase.com/organization/apollo-claw",
        "https://www.designsbydaveo.com",
        "https://clutch.co/profile/apollo-claw",
        "https://www.goodfirms.co/company/apollo-claw",
        "https://aiagentsdirectory.com/agency/apollo-claw",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "AI Consulting Services",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Custom AI Agent Development" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Agent Implementation" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Strategy Consulting" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Automation for Small Business" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Fractional Chief AI Officer" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Consulting for Enterprise Organizations" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Consulting for Universities" } },
        ],
      },
    },
    {
      // David as his own node (lib/seo.ts PERSON_ID). The business names him as founder, blog
      // posts as author, and /company as its subject, all by reference.
      "@type": "Person",
      "@id": PERSON_ID,
      name: "David Oralevich",
      givenName: "David",
      familyName: "Oralevich",
      jobTitle: "Founder, AI Automation Consultant",
      url: "https://apolloclaw.ai/company",
      image: "https://apolloclaw.ai/david-oralevich.png",
      worksFor: ORG_REF,
      email: "david@apolloclaw.ai",
      sameAs: ["https://www.designsbydaveo.com"],
    },
    {
      "@type": "WebSite",
      "@id": "https://apolloclaw.ai/#website",
      url: "https://apolloclaw.ai",
      name: "Apollo Claw",
      publisher: ORG_REF,
      inLanguage: "en-US",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Applies the saved dashboard theme BEFORE first paint. Without it the page renders
            light, React mounts, and the effect flips it to dark a frame later — a white flash
            on every load for anyone who chose dark. Has to be inline and synchronous in <head>
            for that reason; it is the one thing a component cannot do.

            Dashboard paths only, matching ThemeProvider's scope: the marketing pages carry
            literal hex and have no dark styling to switch to. The key and the light/dark/system
            values are duplicated from components/ThemeProvider.tsx — change one, change both. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(!location.pathname.startsWith("/dashboard"))return;var m=localStorage.getItem("apolloclaw-theme")||"light";if(m==="dark"||(m==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.classList.add("dark")}}catch(e){}})()`,
          }}
        />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} ${bricolage.variable} font-body`}
        style={{ fontFamily: "var(--font-body), Inter, sans-serif", "--font-display": "var(--font-body)", "--font-mono": "'IBM Plex Mono', monospace" } as React.CSSProperties}
      >
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        {/* Google Consent Mode v2. Analytics storage starts DENIED, so no analytics cookie or
            identifier is written until the visitor accepts in the banner (components/
            CookieConsent.tsx, which calls gtag('consent','update',...)). A returning visitor's
            stored choice is replayed here synchronously, before the config call, so they don't
            spend the first 500ms of every page in the denied state.

            send_page_view is NOT disabled any more, and that was the bug. It was off because
            PageViewTracker sends page_view itself — but that component's effect runs at
            hydration, while both of these scripts are afterInteractive and may not have defined
            window.gtag yet. When they had not, the tracker hit its `typeof gtagFn !== 'function'`
            guard, returned, and never retried: its deps are [pathname, searchParams], neither of
            which changes on a cold load. So the FIRST page view of every visit was dropped, and
            with GA's own one disabled, a visitor who landed and left recorded nothing at all.

            The config call handles the first view now — it is queued into dataLayer by the inline
            gtag shim above, so it cannot lose the race — and the tracker covers soft navigations
            only. */}
        <Script id="google-analytics" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('consent', 'default', {
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied',
            analytics_storage: 'denied',
            wait_for_update: 500
          });
          try {
            if (localStorage.getItem('ac-cookie-consent-v2') === 'accepted') {
              gtag('consent', 'update', { analytics_storage: 'granted' });
            }
          } catch (e) {}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}');
        `}</Script>
        {/* ChatGPT Ads pixel. Skips private routes and follows the same cookie banner choice. */}
        <Script id="openai-pixel" strategy="afterInteractive">{OPENAI_PIXEL_SNIPPET}</Script>
        <PageViewTracker />
        <BookCallTracking />
        <AdVisitTracking />
        {/* CHAT_API_TOKEN travels from here to Donna, in both places she renders. Read in one
            spot so the value the browser sends and the value app/api/chat/route.ts checks are
            the same variable and cannot drift; unset, both sides go quiet together. */}
        <RootShell chatToken={process.env.CHAT_API_TOKEN ?? ""}>{children}</RootShell>
        {/* Outside RootShell so it also shows on the dashboard/login surfaces, which render
            bare children but still load the analytics script from this layout. */}
        <CookieConsent />
        <Toaster richColors />
      </body>
    </html>
  );
}
