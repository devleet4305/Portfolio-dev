import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { ToastProvider } from "@/components/shared/ToastProvider";
import { ThemeProvider } from "@/components/theme/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  title: {
    default: `${siteConfig.name} | ${siteConfig.title}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: "DevOps Engineer and Full-Stack Developer focused on CI/CD, cloud infrastructure, containers, and reliable web applications.",
  keywords: [
    siteConfig.name,
    siteConfig.title,
    siteConfig.subtitle,
    "DevOps Engineer",
    "Full-Stack Developer",
    "Cloud Infrastructure",
    "CI/CD",
    "Docker",
    "Kubernetes",
    "Terraform",
    "Observability",
    "Web Developer",
    "Frontend Developer",
    "Next.js Developer",
    "React Developer",
    "Node.js Developer",
    "MongoDB Developer",
  ],
  authors: [{ name: siteConfig.name }],
  openGraph: {
    type: "website",
    title: `${siteConfig.name} | ${siteConfig.title}`,
    description: "DevOps Engineer and Full-Stack Developer focused on CI/CD, cloud infrastructure, containers, and reliable web applications.",
    siteName: `${siteConfig.name} Portfolio`,
    images: [
      {
        url: "/portfolio2.jpg",
        width: 1200,
        height: 630,
        alt: `Tahajib Munna Portfolio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.title}`,
    description: "DevOps Engineer and Full-Stack Developer focused on CI/CD, cloud infrastructure, containers, and reliable web applications.",
    images: ["/portfolio2.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
      )}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <ToastProvider />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
