import { ActionLabelsProvider } from "@/components/core/ActionLabels";
import { getPageGlobal } from "@/lib/page-content";
import type { Metadata } from "next";
import "maplibre-gl/dist/maplibre-gl.css";
import "./globals.css";
import { SiteLocaleProvider } from "@/components/core/SiteLocaleProvider";
import { ProductTransitionProvider } from "@/components/core/ProductTransitionProvider";
import { SmoothScrollProvider } from "@/components/core/SmoothScrollProvider";
import { CookieConsentProvider } from "@/components/core/CookieConsent";
import { getRequestLocale } from "@/i18n/request";
import { getSiteContent } from "@/i18n/site-content";

export const metadata: Metadata = {
  title: "Aqua Pharma | Welfare Below Water",
  description: "Prevention and Control of Disease in Aquaculture",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getRequestLocale();
  const content = getSiteContent(locale);
  const actions = await getPageGlobal('interface-copy', locale);

  return (
    <html lang={locale} className="motion-safe:scroll-smooth">
      <body className="antialiased">
        <SiteLocaleProvider locale={locale} content={content}>
          <ActionLabelsProvider value={actions}><CookieConsentProvider>
            <SmoothScrollProvider>
              <ProductTransitionProvider>{children}</ProductTransitionProvider>
            </SmoothScrollProvider>
          </CookieConsentProvider></ActionLabelsProvider>
        </SiteLocaleProvider>
      </body>
    </html>
  );
}
