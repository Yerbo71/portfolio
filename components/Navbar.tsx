"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useTranslation } from "@/app/i18n/client";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar({ lng }: { lng: string }) {
  const { t } = useTranslation(lng, "translation");
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: t('nav.about'), href: "#about" },
    { name: t('nav.experience'), href: "#experience" },
    { name: t('nav.projects'), href: "#projects" },
    { name: t('nav.skills'), href: "#skills" },
    { name: t('nav.contact'), href: "#contact" },
  ];


  return (
    <header className="fixed top-0 w-full z-50 transition-all duration-300 bg-[#020817] border-b shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <a href="#" className="text-xl font-bold tracking-tighter">
          Portfolio
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <a key={item.name} href={item.href} className="text-sm font-medium hover:text-primary transition-colors">
              {item.name}
            </a>
          ))}
          <LanguageSwitcher lng={lng} />
        </nav>

        {/* Mobile Nav Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <LanguageSwitcher lng={lng} />
          <button className="p-2" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-[#020817] border-b shadow-lg p-4 flex flex-col gap-4">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm font-medium hover:text-primary transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
