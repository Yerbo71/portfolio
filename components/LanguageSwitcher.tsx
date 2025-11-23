'use client'

import { languages } from '@/app/i18n/settings'
import { usePathname, useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Globe } from 'lucide-react'
import { useState } from 'react'

export default function LanguageSwitcher({ lng }: { lng: string }) {
  const pathname = usePathname()
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)

  const redirectedPathName = (locale: string) => {
    if (!pathname) return '/'
    const segments = pathname.split('/')
    segments[1] = locale
    return segments.join('/')
  }

  const handleLanguageChange = (locale: string) => {
    const newPath = redirectedPathName(locale)
    router.push(newPath)
    setIsOpen(false)
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-md hover:bg-accent hover:text-accent-foreground transition-colors flex items-center gap-2 cursor-pointer"
      >
        <Globe className="w-5 h-5" />
        <span className="uppercase text-sm font-medium">{lng}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-5 w-32 rounded-md border bg-[#020817] p-1 shadow-md z-50">
          {languages.map((l) => (
            <button
              key={l}
              onClick={() => handleLanguageChange(l)}
              className={cn(
                "w-full text-left px-3 py-2 text-sm rounded-sm transition-colors hover:bg-accent hover:text-accent-foreground cursor-pointer hover:font-bold",
                lng === l && "bg-accent/50 font-bold"
              )}
            >
              {l === 'en' ? 'English' : l === 'ru' ? 'Русский' : 'Қазақша'}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
