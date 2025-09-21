import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  title: "Know Your Besties - Create Fun Quiz Questions for Your Best Friend",
  description:
    "Create personalized quiz questions for your best friend and discover how well they know you. Share fun questions, get honest answers, and strengthen your friendship through meaningful conversations.",
  keywords: [
    "bestie quiz",
    "friendship test",
    "best friend questions",
    "friendship quiz",
    "know your friend",
    "personal questions",
    "friendship game",
    "bestie test",
    "friend quiz maker",
    "friendship questions",
  ],
  authors: [{ name: "Know Your Besties" }],
  creator: "Know Your Besties",
  publisher: "Know Your Besties",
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
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: baseUrl,
    siteName: "Know Your Besties",
    title: "Know Your Besties - Create Fun Quiz Questions for Your Best Friend",
    description:
      "Create personalized quiz questions for your best friend and discover how well they know you. Share fun questions, get honest answers, and strengthen your friendship.",
    images: [
      {
        url: `${baseUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Know Your Besties - Friendship Quiz Maker",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Know Your Besties - Create Fun Quiz Questions for Your Best Friend",
    description:
      "Create personalized quiz questions for your best friend and discover how well they know you. Share fun questions, get honest answers, and strengthen your friendship.",
    images: [`${baseUrl}/og-image.png`],
  },
  alternates: {
    canonical: baseUrl,
  },
  category: "Entertainment",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.className} antialiased`}>
        {children}
        <Toaster
          position="top-center"
          toastOptions={{
            classNames: {
              toast:
                "bg-yellow-100 border border-yellow-400 text-yellow-900 rounded-lg shadow-lg",
              success: "bg-green-100 border border-green-400 text-green-900",
              error: "bg-red-100 border border-red-400 text-red-900",
            },
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: "Know Your Besties",
              url: baseUrl,
              description:
                "Create personalized quiz questions for your bestie and see how much they really know you! Fun Hinglish style quiz app for friends in India.",
              applicationCategory: "GameApplication",
              operatingSystem: "Any",
              inLanguage: "en-IN",
              areaServed: {
                "@type": "Country",
                name: "India",
              },
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "INR",
              },
              author: {
                "@type": "Organization",
                name: "Know Your Besties",
              },
              image: `${baseUrl}/og-image.png`,
            }),
          }}
        />
      </body>
    </html>
  );
}
