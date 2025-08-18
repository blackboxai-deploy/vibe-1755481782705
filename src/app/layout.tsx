import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { portfolioConfig } from "@/lib/projects";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${portfolioConfig.personal.name} - ${portfolioConfig.personal.title}`,
  description: portfolioConfig.personal.bio,
  keywords: [
    "portfolio", 
    "developer", 
    "web development", 
    "full stack", 
    ...portfolioConfig.skills
  ],
  authors: [{ name: portfolioConfig.personal.name }],
  creator: portfolioConfig.personal.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: portfolioConfig.social.website,
    title: `${portfolioConfig.personal.name} - ${portfolioConfig.personal.title}`,
    description: portfolioConfig.personal.bio,
    siteName: `${portfolioConfig.personal.name} Portfolio`,
    images: [
      {
        url: portfolioConfig.personal.avatar,
        width: 1200,
        height: 630,
        alt: `${portfolioConfig.personal.name} - ${portfolioConfig.personal.title}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolioConfig.personal.name} - ${portfolioConfig.personal.title}`,
    description: portfolioConfig.personal.bio,
    images: [portfolioConfig.personal.avatar],
    creator: "@alexdev",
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
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}