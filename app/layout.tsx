import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-plus-jakarta",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? (process.env.NEXT_PUBLIC_SITE_URL.startsWith("http")
      ? process.env.NEXT_PUBLIC_SITE_URL
      : `https://${process.env.NEXT_PUBLIC_SITE_URL}`)
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "https://listobyte-xi.vercel.app";

export const metadata: Metadata = {
  title: "LISTOBYTE | AI Powered Web3 Growth Agency",
  description:
    "Listobyte is an AI-powered Web3 growth agency helping blockchain startups, cryptocurrency projects and Web3 businesses build, launch and scale globally. From crypto marketing and exchange listing support to blockchain development and strategic growth.",
  keywords: [
    "Web3 Growth Agency",
    "AI Powered Web3 Agency",
    "Crypto Marketing Agency",
    "Web3 Marketing Services",
    "CEX Listing Support",
    "DEX Listing Support",
    "Blockchain Development Services",
    "Smart Contract Development",
    "Token Development Services",
    "Web3 Branding Agency",
    "Crypto PR Services",
  ],
  authors: [{ name: "LISTOBYTE" }],
  creator: "LISTOBYTE",
  publisher: "LISTOBYTE",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/brand/icon.PNG", type: "image/png" },
    ],
    apple: [{ url: "/brand/icon.PNG" }],
  },
  openGraph: {
    title: "LISTOBYTE | AI Powered Web3 Growth Agency",
    description:
      "Building the Future of Web3. Accelerating Your Growth. End-to-end blockchain development, marketing, exchange listings, and market making.",
    url: siteUrl,
    siteName: "LISTOBYTE",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "LISTOBYTE - AI Powered Web3 Growth Agency",
        type: "image/png",
      },
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "LISTOBYTE - AI Powered Web3 Growth Agency",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LISTOBYTE | AI Powered Web3 Growth Agency",
    description:
      "Building the Future of Web3. Accelerating Your Growth. Helping blockchain startups and Web3 businesses build, launch and scale globally.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "LISTOBYTE",
        url: siteUrl,
        logo: `${siteUrl}/brand/Logo%20white.PNG`,
        image: `${siteUrl}/og-image.png`,
        description:
          "AI-powered Web3 growth agency helping blockchain startups, cryptocurrency projects and Web3 businesses build, launch and scale globally.",
        areaServed: [
          {
            "@type": "Country",
            name: "United Arab Emirates",
          },
          {
            "@type": "Country",
            name: "India",
          },
          {
            "@type": "AdministrativeArea",
            name: "Global",
          },
        ],
        knowsAbout: [
          "Web3 Marketing",
          "Crypto Marketing",
          "Blockchain Development",
          "Smart Contract Engineering",
          "CEX & DEX Listing Support",
          "Token Architecture",
          "Market Making",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "LISTOBYTE",
        publisher: {
          "@id": `${siteUrl}/#organization`,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "What is Listobyte?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Listobyte is an AI-powered Web3 growth agency providing blockchain development, crypto marketing, exchange listing support, market-making solutions, branding and Web3 consulting.",
            },
          },
          {
            "@type": "Question",
            name: "What services does Listobyte offer?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Listobyte offers crypto marketing, Web3 marketing, CEX and DEX listing support, blockchain development, smart contract development, market making, token development, PR and branding services.",
            },
          },
          {
            "@type": "Question",
            name: "Does Listobyte provide crypto exchange listing services?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Listobyte provides exchange listing consultation, introductions and coordination support for eligible cryptocurrency projects, subject to exchange requirements and approval.",
            },
          },
          {
            "@type": "Question",
            name: "Does Listobyte work with international blockchain projects?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Listobyte works with blockchain founders, cryptocurrency startups and Web3 businesses seeking global growth opportunities.",
            },
          },
          {
            "@type": "Question",
            name: "Does Listobyte provide blockchain development?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Services include token development, smart contracts, decentralised applications and blockchain-based project development.",
            },
          },
          {
            "@type": "Question",
            name: "How can I start working with Listobyte?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Contact the Listobyte team through the website enquiry form or email to discuss your project requirements and receive a suitable proposal.",
            },
          },
          {
            "@type": "Question",
            name: "Where is Listobyte located?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Listobyte operates through its Dubai, UAE and India business presence. Contact the team for current office and meeting information.",
            },
          },
        ],
      },
    ],
  };

  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${plusJakartaSans.className} ${plusJakartaSans.variable} bg-[#080808] text-white antialiased selection:bg-[#FF7900] selection:text-white min-h-screen`}>
        {children}
      </body>
    </html>
  );
}

