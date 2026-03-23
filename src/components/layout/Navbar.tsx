"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "@/components/providers/I18nProvider";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, dict } = useI18n();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const navLinks = [
    { href: `/${lang}`, label: dict.nav.home },
    { href: `/${lang}/tours`, label: dict.nav.tours },
    { href: `/${lang}/flights`, label: dict.nav.flights },
    { href: `/${lang}/transfer`, label: dict.nav.transfer },
    { href: `/${lang}/news`, label: dict.nav.news },
    { href: `/${lang}/partners`, label: dict.nav.partners },
    { href: `/${lang}/about`, label: dict.nav.about },
    { href: `/${lang}/contacts`, label: dict.nav.contacts },
  ];

  const switchLangHref = () => {
    const currentPath = pathname || `/${lang}`;
    // Replace the opening /ru or /en with the other language
    const otherLang = lang === "ru" ? "en" : "ru";
    if (currentPath.startsWith(`/${lang}`)) {
      return currentPath.replace(`/${lang}`, `/${otherLang}`);
    }
    return `/${otherLang}`;
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#f7f3ec]/85 backdrop-blur-[16px] border-b border-black/5"
            : "bg-[#f7f3ec]/70 backdrop-blur-[10px]"
        }`}
      >
        <div
          className={`container-site flex items-center justify-between transition-all duration-300 ${
            scrolled ? "py-4" : "py-5 md:py-7"
          }`}
        >
          <Link
            href={`/${lang}`}
            className="font-headline text-2xl font-semibold tracking-[-0.03em] text-[#111111] md:text-3xl"
          >
            {dict.common.agency}
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-body text-[10px] uppercase tracking-[0.16em] text-[#6b655d] transition hover:text-[#111111]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {/* Language Switcher */}
            <Link
              href={switchLangHref()}
              className="text-[12px] font-medium tracking-[0.1em] text-[#6b655d] hover:text-[#171717] transition"
            >
              {lang === "ru" ? "EN" : "RU"}
            </Link>

            <Link href={`/${lang}/contacts`} className="btn-primary hidden sm:inline-flex">
              {dict.common.book}
            </Link>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="relative z-[60] flex h-10 w-10 flex-col items-center justify-center gap-[5px] lg:hidden"
              aria-label="Menu"
            >
              <span
                className={`block h-[1.5px] w-5 bg-[#171717] transition-all duration-300 ${
                  menuOpen ? "translate-y-[6.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-[1.5px] w-5 bg-[#171717] transition-all duration-300 ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-[1.5px] w-5 bg-[#171717] transition-all duration-300 ${
                  menuOpen ? "-translate-y-[6.5px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-40 bg-[#f7f3ec] transition-all duration-500 lg:hidden ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="container-site flex h-full flex-col justify-center gap-6 pt-20">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-headline text-[36px] leading-[1.1] tracking-[-0.03em] text-[#171717] transition hover:opacity-60"
            >
              {link.label}
            </Link>
          ))}

          <div className="mt-8 flex gap-4 items-center">
            <Link
              href={`/${lang}/contacts`}
              onClick={() => setMenuOpen(false)}
              className="btn-primary"
            >
              {dict.common.request}
            </Link>
            
            <Link
              href={switchLangHref()}
              onClick={() => setMenuOpen(false)}
              className="px-4 py-3 border border-black/15 text-[12px] uppercase font-medium tracking-[0.16em]"
            >
              {lang === "ru" ? "English" : "Русский"}
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}