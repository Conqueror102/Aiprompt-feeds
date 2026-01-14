import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Space_Grotesk } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"
import QueryProvider from "@/components/providers/QueryProvider"
import CookieConsent from "@/components/CookieConsent"

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
})

export const metadata: Metadata = {
  title: "AI Prompts - Share & Discover AI Prompts",
  description:
    "Browse, post, save, and share prompts for different AI agents like ChatGPT, Gemini, Stable Diffusion, and more.",
  generator: 'v0.dev',
  // Favicon configuration
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      { rel: 'android-chrome-192x192', url: '/android-chrome-192x192.png' },
      { rel: 'android-chrome-512x512', url: '/android-chrome-512x512.png' },
    ],
  },
  // PWA Manifest
  manifest: '/site.webmanifest',
  // Google Search Console Verification
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '',
  },
  // SEO metadata base
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://aiprompt-feeds.vercel.app'),
  alternates: {
    canonical: '/',
  },
  // Robots directives
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  // Open Graph for social sharing
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'AI Prompt Hub',
    title: 'AI Prompts - Share & Discover AI Prompts',
    description: 'Browse, post, save, and share prompts for different AI agents like ChatGPT, Gemini, Stable Diffusion, and more.',
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://aiprompt-feeds.vercel.app'}/logoBG.png`,
        width: 1200,
        height: 630,
        alt: 'AI Prompt Hub',
      },
    ],
  },
  // Twitter Card
  twitter: {
    card: 'summary_large_image',
    title: 'AI Prompts - Share & Discover AI Prompts',
    description: 'Browse, post, save, and share prompts for different AI agents.',
    images: [`${process.env.NEXT_PUBLIC_BASE_URL || 'https://aiprompt-feeds.vercel.app'}/logoBG.png`],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7190354149858761"
          crossOrigin="anonymous"
        />
      </head>
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <QueryProvider>
            {children}
            <Toaster />
            <CookieConsent />
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
