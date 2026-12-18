import type { Metadata } from "next";
import { Fraunces, Geist, Noto_Sans_Telugu } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { WelcomeCurtain } from "@/components/home/WelcomeCurtain";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { defaultLocale, isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { siteUrl } from "@/lib/site";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const notoTelugu = Noto_Sans_Telugu({
  subsets: ["telugu"],
  variable: "--font-noto-telugu",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale = isLocale(locale) ? locale : defaultLocale;
  const dict = getDictionary(safeLocale);

  return {
    metadataBase: siteUrl,
    title: {
      default: `${dict.site.name} — ${dict.site.tagline}`,
      template: `%s | ${dict.site.name}`,
    },
    description: dict.site.description,
    applicationName: dict.site.name,
    openGraph: {
      title: dict.site.name,
      description: dict.site.description,
      type: "website",
      locale: safeLocale === "te" ? "te_IN" : "en_IN",
    },
    alternates: {
      languages: {
        en: "/en",
        te: "/te",
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);

  return (
    <html
      lang={locale}
      className={`${geist.variable} ${notoTelugu.variable} ${fraunces.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var p=location.pathname;var home=p==='/en'||p==='/te'||p==='/en/'||p==='/te/';if(!home||sessionStorage.getItem('mrn-welcome-seen')==='1'){document.documentElement.dataset.mrnWelcome='hide'}}catch(e){}})();`,
          }}
        />
        <noscript>
          <style
            dangerouslySetInnerHTML={{
              __html: ".mrn-welcome-curtain{display:none!important}",
            }}
          />
        </noscript>
        <WelcomeCurtain />
        <Navbar
          locale={locale}
          labels={dict.nav}
          siteName={dict.site.name}
          tagline={dict.site.tagline}
        />
        <main className="flex-1">{children}</main>
        <Footer locale={locale} dict={dict} />
      </body>
    </html>
  );
}
