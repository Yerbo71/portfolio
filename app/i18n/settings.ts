export const fallbackLng = 'en'
export const languages = [fallbackLng, 'ru', 'kz']
export const defaultNS = 'translation'
export const cookieName = 'i18next'

export function getOptions(lng = fallbackLng, ns = defaultNS) {
  return {
    // debug: true,
    supportedLngs: languages,
    fallbackLng,
    lng,
    defaultNS,
    ns,
    react: { useSuspense: false }
  }
}
