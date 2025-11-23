"use client";

import { I18nextProvider } from "react-i18next";
import { createInstance, Resource } from "i18next";
import { initReactI18next } from "react-i18next/initReactI18next";
import resourcesToBackend from "i18next-resources-to-backend";
import { ReactNode } from "react";

export default function TranslationsProvider({
  children,
  locale,
  namespaces,
  resources,
}: {
  children: ReactNode;
  locale: string;
  namespaces: string[];
  resources: Resource;
}) {
  const i18n = createInstance();

  i18n
    .use(initReactI18next)
    .use(
      resourcesToBackend((language: string, namespace: string) =>
        import(`@/app/i18n/locales/${language}/${namespace}.json`)
      )
    )
    .init({
      lng: locale,
      resources,
      fallbackLng: "en",
      supportedLngs: ["en", "ru", "kz"],
      defaultNS: namespaces[0],
      fallbackNS: namespaces[0],
      ns: namespaces,
      preload: resources ? [] : ["en", "ru", "kz"],
    });

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
