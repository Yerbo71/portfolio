import { Inter } from "next/font/google";
import "@/app/globals.css";
import { cn } from "@/lib/utils";
import { languages } from "@/app/i18n/settings";

const inter = Inter({ subsets: ["latin"] });

export async function generateStaticParams() {
  return languages.map((lng) => ({ lng }))
}

import { getTranslation } from "@/app/i18n";
import TranslationsProvider from "@/components/TranslationsProvider";

export async function generateMetadata({ params }: { params: Promise<{ lng: string }> }) {
  const { lng } = await params;
  const { t } = await getTranslation(lng);
  return {
    title: t('hero.title') + " | Portfolio",
    description: t('hero.description'),
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lng: string }>;
}>) {
  const { lng } = await params;
  const { resources } = await getTranslation(lng);
  
  return (
    <html lang={lng} dir={lng === 'ar' ? 'rtl' : 'ltr'} className="scroll-smooth">
      <body className={cn(inter.className, "antialiased min-h-screen text-foreground")}>
        <TranslationsProvider locale={lng} namespaces={['translation']} resources={resources}>
          {children}
        </TranslationsProvider>
      </body>
    </html>
  );
}
