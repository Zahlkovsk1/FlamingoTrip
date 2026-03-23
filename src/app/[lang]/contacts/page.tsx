"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Instagram, Send } from "lucide-react";
import { useI18n } from "@/components/providers/I18nProvider";

export default function ContactsPage() {
  const { dict } = useI18n();
  const d = dict.contactsPage;

  return (
    <>
      <Navbar />
      <main>
        <section className="bg-[#f7f3ec] pt-36 pb-24 md:pt-48 md:pb-32">
          <div className="container-site">
            <span className="eyebrow">{d.eyebrow}</span>

            <h1 className="font-headline mt-7 text-[46px] leading-[0.96] tracking-[-0.035em] text-[#171717] sm:text-[58px] md:text-[78px]">
              {d.title}
            </h1>

            <p className="mt-8 max-w-xl text-sm leading-7 text-[#6b655d] md:text-[15px]">
              {d.desc}
            </p>
          </div>
        </section>

        <section className="bg-[#efeae2] py-24 md:py-36">
          <div className="container-site grid grid-cols-1 gap-16 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-4 lg:col-span-3">
              <div className="space-y-12">
                <div>
                  <h3 className="font-headline text-2xl tracking-[-0.02em] text-[#171717]">
                    {d.lblEmail}
                  </h3>
                  <a
                    href="mailto:contact@flamingotrip.uz"
                    className="mt-4 block text-sm text-[#6b655d] transition hover:text-[#171717]"
                  >
                    contact@flamingotrip.uz
                  </a>
                </div>

                <div>
                  <h3 className="font-headline text-2xl tracking-[-0.02em] text-[#171717]">
                    {d.lblPhone}
                  </h3>
                  <a
                    href="tel:+998123456789"
                    className="mt-4 block text-sm text-[#6b655d] transition hover:text-[#171717]"
                  >
                    +998 XX XXX XX XX
                  </a>
                </div>

                <div>
                  <h3 className="font-headline text-2xl tracking-[-0.02em] text-[#171717]">
                    {d.lblAddress}
                  </h3>
                  <address
                    className="mt-4 text-sm font-normal leading-6 text-[#6b655d]"
                    dangerouslySetInnerHTML={{ __html: d.addressVal }}
                  />
                  <div className="mt-6 flex gap-4">
                    <a
                      href="https://instagram.com/youragency"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#171717] transition hover:opacity-70"
                      aria-label="Instagram"
                    >
                      <Instagram size={20} />
                    </a>
                    <a
                      href="https://t.me/youragency"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#171717] transition hover:opacity-70"
                      aria-label="Telegram"
                    >
                      <Send size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-8 lg:col-start-6">
              <form
                action="https://formspree.io/f/mqeyojwl"
                method="POST"
                className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2"
              >
                <div className="relative border-b border-black/20 pb-2 transition-colors focus-within:border-black/60">
                  <label
                    htmlFor="firstName"
                    className="mb-2 block text-[10px] uppercase tracking-[0.16em] text-[#6b655d]"
                  >
                    {dict.contact.form.firstName}
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    required
                    className="w-full bg-transparent text-[#171717] outline-none placeholder:text-transparent"
                  />
                </div>

                <div className="relative border-b border-black/20 pb-2 transition-colors focus-within:border-black/60">
                  <label
                    htmlFor="lastName"
                    className="mb-2 block text-[10px] uppercase tracking-[0.16em] text-[#6b655d]"
                  >
                    {dict.contact.form.lastName}
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    required
                    className="w-full bg-transparent text-[#171717] outline-none placeholder:text-transparent"
                  />
                </div>

                <div className="relative border-b border-black/20 pb-2 transition-colors focus-within:border-black/60">
                  <label
                    htmlFor="email"
                    className="mb-2 block text-[10px] uppercase tracking-[0.16em] text-[#6b655d]"
                  >
                    {dict.contact.form.email}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full bg-transparent text-[#171717] outline-none placeholder:text-transparent"
                  />
                </div>

                <div className="relative border-b border-black/20 pb-2 transition-colors focus-within:border-black/60">
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-[10px] uppercase tracking-[0.16em] text-[#6b655d]"
                  >
                    {dict.contact.form.phone}
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    className="w-full bg-transparent text-[#171717] outline-none placeholder:text-transparent"
                  />
                </div>

                <div className="relative border-b border-black/20 pb-2 transition-colors focus-within:border-black/60 sm:col-span-2">
                  <label
                    htmlFor="message"
                    className="mb-2 block text-[10px] uppercase tracking-[0.16em] text-[#6b655d]"
                  >
                    {dict.contact.form.message}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    className="w-full resize-none bg-transparent text-[#171717] outline-none placeholder:text-transparent"
                  />
                </div>

                <input
                  type="hidden"
                  name="_subject"
                  value="New inquiry - Flamingo Trip Contacts Page"
                />
                <input
                  type="text"
                  name="_gotcha"
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="pt-4 sm:col-span-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center border border-[#171717] bg-transparent px-8 py-4 text-[10px] uppercase tracking-[0.16em] text-[#171717] transition hover:bg-[#171717] hover:text-[#f7f3ec]"
                  >
                    {dict.contact.form.submit}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
