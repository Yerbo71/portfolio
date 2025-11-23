"use client";

import { useTranslation } from "@/app/i18n/client";

export default function Footer({ lng }: { lng: string }) {
  const { t } = useTranslation(lng);

  return (
    <footer className="py-6 border-t bg-background">
      <div className="container px-4 mx-auto text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Portfolio. {t('footer.rights')}</p>
      </div>
    </footer>
  );
}
