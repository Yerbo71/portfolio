import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import acceptLanguage from 'accept-language'
import { fallbackLng, languages, cookieName } from './app/i18n/settings'

acceptLanguage.languages(languages)

export const config = {
  matcher: [
    '/:path*',
  ]
}
export function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname

  // Пропускаем статику, _next, api, favicon, site.webmanifest и т.д.
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/static') ||
    pathname === '/favicon.ico' ||
    pathname === '/site.webmanifest' ||
    pathname.match(/\.(png|jpg|jpeg|svg|webp|avif|gif|css|js|ico)$/)
  ) {
    return NextResponse.next()
  }

  // Далее твоя логика i18n редиректа
  let lng
  if (req.cookies.has(cookieName)) lng = acceptLanguage.get(req.cookies.get(cookieName)?.value)
  if (!lng) lng = acceptLanguage.get(req.headers.get('Accept-Language'))
  if (!lng) lng = fallbackLng

  if (!languages.some(loc => pathname.startsWith(`/${loc}`))) {
    return NextResponse.redirect(new URL(`/${lng}${pathname}`, req.url))
  }

  if (req.headers.has('referer')) {
    const refererUrl = new URL(req.headers.get('referer')!)
    const lngInReferer = languages.find((l) => refererUrl.pathname.startsWith(`/${l}`))
    const response = NextResponse.next()
    if (lngInReferer) response.cookies.set(cookieName, lngInReferer)
    return response
  }

  return NextResponse.next()
}
