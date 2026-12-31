import type { Metadata } from "next";
import { Host_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { home_page_data } from "@/data/home";

const font = Host_Grotesk({
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://github.com/xibhi"),

  title: home_page_data.shortName,

  description: home_page_data.bio,

  keywords: [
    "cyber security",
    "web app exploitation",
    "wireless security",
    "scripting",
    "automation",
    "software engineering",
    "hardware",
    "bug bounty",
    "cve",
    "sibhi balamurugan",
    "xibhi",
  ],

  authors: [{ name: home_page_data.name, url: "https://github.com/xibhi" }],

  creator: home_page_data.name,

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    siteName: home_page_data.shortName,
    title: home_page_data.shortName,
    description: home_page_data.bio,
    url: "https://github.com/xibhi",
    images: [
      {
        url: "/avatar.webp",
        alt: home_page_data.name,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: home_page_data.shortName,
    description: home_page_data.bio,
    creator: "@xibhi_",
    images: ["/avatar.webp"],
  },

  icons: {
    icon: "/avatar.webp",
    shortcut: "/avatar.webp",
    apple: "/avatar.webp",
  },

  category: "technology",
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f4f5" },
    { media: "(prefers-color-scheme: dark)", color: "#1a172b" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${font.className} bg-zinc-100 antialiased dark:bg-background`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
