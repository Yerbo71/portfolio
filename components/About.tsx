"use client";

import { useTranslation } from "@/app/i18n/client";

export default function About({ lng }: { lng: string }) {
  const { t } = useTranslation(lng);
  
  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container px-4 mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center">{t('about.title')}</h2>
        <div className="max-w-3xl mx-auto text-lg text-muted-foreground space-y-6">
          <p>
            {t('about.p1')}
          </p>
          <p>
            {t('about.p2')}
          </p>
        </div>
      </div>
    </section>
  );
}
