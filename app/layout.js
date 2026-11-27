import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "400 600",
  variable: "--font-inter",
  display: "swap",
});
const ibmPlexMono = localFont({
  src: [
    { path: "./fonts/ibm-plex-mono-400.woff2", weight: "400" },
    { path: "./fonts/ibm-plex-mono-500.woff2", weight: "500" },
  ],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata = {
  title: "Portfolio - Jqhxnn",
  description:
    "JavaScript developer from Germany learning Next.js. Building things to figure out how they work.",
    keywords: [
        "johann",
        "jqhxnn",
        "jq",
        "jqhxnn portfolio",
        "johann portfolio",
    ],
    authors: [{ name: "Jqhxnn" }],
    creator: "johann",
    publisher: "jqhxnn.me",
    icons: {
        icon: [{ url: "/logo.webp", type: "image/webp", sizes: "any" }],
        shortcut: "/logo.webp",
        apple: [{ url: "/logo.webp", sizes: "2048x2048", type: "image/webp" }],
    },
    openGraph: {
        type: "website",
        url: "https://jqhxnn.me",
        siteName: "jqhxnn",
        title: "Portfolio - Jqhxnn",
        description:
            "JavaScript developer from Germany learning Next.js. Building things to figure out how they work.",
        images: [
            {
                url: "/logo.webp",
                width: 2048,
                height: 2048,
                alt: "jqhxnn logo",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Portfolio - Jqhxnn",
        description:
            "JavaScript developer from Germany learning Next.js. Building things to figure out how they work.",
        images: ["/logo.webp"],
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${ibmPlexMono.variable}`}>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}