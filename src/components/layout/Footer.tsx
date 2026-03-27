"use client";

import { Instagram, Send } from "lucide-react";
import Link from "next/link";
import { useI18n } from "@/components/providers/I18nProvider";

export default function Footer() {
  const { lang, dict } = useI18n();

  return (
    <footer className="bg-[#ebe6de]">
      <div className="container-site grid grid-cols-1 gap-16 px-0 py-20 md:grid-cols-4 md:gap-10 md:py-24">
        <div className="md:col-span-1">
          <Link
            href={`/${lang}`}
            className="font-headline text-[28px] tracking-[-0.03em] text-[#171717]"
          >
            {dict.common.agency}
          </Link>

          <p className="mt-6 max-w-[240px] text-sm leading-7 text-[#6b655d]">
            {dict.footer.desc}
          </p>
        </div>

        <div>
          <h4 className="font-headline text-xl italic text-[#171717]">
            {dict.footer.nav}
          </h4>

          <ul className="mt-6 space-y-4">
            <li>
              <Link
                href={`/${lang}/tours`}
                className="text-[10px] uppercase tracking-[0.16em] text-[#6b655d] transition hover:text-[#171717]"
              >
                {dict.nav.tours}
              </Link>
            </li>
            <li>
              <Link
                href={`/${lang}/flights`}
                className="text-[10px] uppercase tracking-[0.16em] text-[#6b655d] transition hover:text-[#171717]"
              >
                {dict.nav.flights}
              </Link>
            </li>
            <li>
              <Link
                href={`/${lang}/transfer`}
                className="text-[10px] uppercase tracking-[0.16em] text-[#6b655d] transition hover:text-[#171717]"
              >
                {dict.nav.transfer}
              </Link>
            </li>
            <li>
              <Link
                href={`/${lang}/news`}
                className="text-[10px] uppercase tracking-[0.16em] text-[#6b655d] transition hover:text-[#171717]"
              >
                {dict.nav.news}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-headline text-xl italic text-[#171717]">
            {dict.footer.company}
          </h4>

          <ul className="mt-6 space-y-4">
            <li>
              <Link
                href={`/${lang}/partners`}
                className="text-[10px] uppercase tracking-[0.16em] text-[#6b655d] transition hover:text-[#171717]"
              >
                {dict.nav.partners}
              </Link>
            </li>
            <li>
              <Link
                href={`/${lang}/about`}
                className="text-[10px] uppercase tracking-[0.16em] text-[#6b655d] transition hover:text-[#171717]"
              >
                {dict.nav.about}
              </Link>
            </li>
            <li>
              <Link
                href={`/${lang}/contacts`}
                className="text-[10px] uppercase tracking-[0.16em] text-[#6b655d] transition hover:text-[#171717]"
              >
                {dict.nav.contacts}
              </Link>
            </li>
            <li>
              <Link
                href={`/${lang}/privacy`}
                className="text-[10px] uppercase tracking-[0.16em] text-[#6b655d] transition hover:text-[#171717]"
              >
                {dict.nav.privacy}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-headline text-xl italic text-[#171717]">
            {dict.footer.connect}
          </h4>

          <p className="mt-6 max-w-[260px] text-xs leading-6 text-[#6b655d]">
            {dict.footer.newsletter}
          </p>

          <div className="mt-8">
            <div className="relative border-b border-black/15 pb-2">
              <input
                type="email"
                placeholder="Email"
                className="w-full border-0 bg-transparent pr-10 text-sm text-[#171717] outline-none placeholder:text-[#908980]"
              />
              <button
                type="button"
                className="absolute right-0 top-1/2 -translate-y-1/2 text-[#171717]"
                aria-label="Submit"
              >
                →
              </button>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <a
              href="https://instagram.com/youragency"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#6b655d] transition hover:text-[#171717]"
              aria-label="Instagram"
            >
              <Instagram size={16} />
            </a>

            <a
              href="https://t.me/youragency"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#6b655d] transition hover:text-[#171717]"
              aria-label="Telegram"
            >
              <Send size={16} />
            </a>
          </div>

          <p className="mt-10 text-[10px] uppercase tracking-[0.16em] text-[#6b655d]">
            {dict.footer.rights}
          </p>
        </div>
      </div>

      {/* Payment methods bar */}
      <div className="border-t border-black/10">
        <div className="container-site flex flex-wrap items-center gap-4 py-5">
          <span className="text-[10px] uppercase tracking-[0.16em] text-[#6b655d]">
            {dict.footer.payment}
          </span>
          <div className="flex items-center gap-3">
            <img
              src="/Uzcard.png"
              alt="UzCard"
              className="h-7 w-auto opacity-80 transition hover:opacity-100"
            />
            <img
              src="/humo.png"
              alt="Humo"
              className="h-7 w-auto opacity-80 transition hover:opacity-100"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}