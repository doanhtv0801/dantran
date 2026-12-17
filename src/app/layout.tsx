import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { translations, defaultLocale } from "@/lib/i18n";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { safeJsonLdString } from "@/lib/json-ld";

export const metadata: Metadata = {
  metadataBase: new URL("https://dantran.vercel.app"),
  title: {
    default: translations[defaultLocale].meta.title,
    template: "%s | Dan Tran",
  },
  description: translations[defaultLocale].meta.description,
  openGraph: {
    type: "website",
    siteName: "Dan Tran",
    title: translations[defaultLocale].meta.title,
    description: translations[defaultLocale].meta.description,
    url: "https://dantran.vercel.app",
  },
  twitter: {
    card: "summary_large_image",
    title: translations[defaultLocale].meta.title,
    description: translations[defaultLocale].meta.description,
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          // Person structured data — verified facts only (name, job title,
          // employer, public social links). No fabricated credentials,
          // ratings, or review data.
          dangerouslySetInnerHTML={{
            __html: safeJsonLdString({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Dan Tran",
              alternateName: "Trần Văn Doanh",
              jobTitle: "Bridge System Engineer / Technical Coordinator",
              url: "https://dantran.vercel.app",
              image: "https://dantran.vercel.app/portrait.png",
              email: "mailto:doanhtran0801@gmail.com",
              sameAs: [
                "https://www.linkedin.com/in/doanh-tran-van/",
                "https://www.youtube.com/@brse_master",
                "https://www.facebook.com/profile.php?id=100084838954115",
              ],
            }),
          }}
        />
        <LanguageProvider>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
