"use client";

import { useI18n } from "@/components/providers/I18nProvider";

export default function Contact() {
  const { dict } = useI18n();

  return (
    <section className="bg-[#111111] py-24 text-[#f7f3ec] md:py-36">
      <div className="container-site">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5 md:pr-12">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#f7f3ec]/60">
              {dict.contact.eyebrow}
            </span>

            <h2 className="font-headline mt-8 text-[36px] leading-[1.05] tracking-[-0.03em] text-white sm:text-[44px] md:text-[56px]">
              {dict.contact.title}
            </h2>

            <div className="mt-10 flex flex-col gap-6 text-sm leading-7 text-[#f7f3ec]/70 md:text-[15px]">
              <p>{dict.contact.desc1}</p>
              <p>{dict.contact.desc2}</p>
            </div>
          </div>

          <div className="md:col-span-7">
            <form
              action="https://formspree.io/f/mqeyojwl"
              method="POST"
              className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2"
            >
              <div className="relative border-b border-[#f7f3ec]/20 pb-2 transition-colors focus-within:border-[#f7f3ec]/60">
                <label
                  htmlFor="firstName"
                  className="mb-2 block text-[10px] uppercase tracking-[0.16em] text-[#f7f3ec]/50"
                >
                  {dict.contact.form.firstName}
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  required
                  className="w-full bg-transparent text-[#f7f3ec] outline-none placeholder:text-transparent"
                />
              </div>

              <div className="relative border-b border-[#f7f3ec]/20 pb-2 transition-colors focus-within:border-[#f7f3ec]/60">
                <label
                  htmlFor="lastName"
                  className="mb-2 block text-[10px] uppercase tracking-[0.16em] text-[#f7f3ec]/50"
                >
                  {dict.contact.form.lastName}
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  className="w-full bg-transparent text-[#f7f3ec] outline-none placeholder:text-transparent"
                />
              </div>

              <div className="relative border-b border-[#f7f3ec]/20 pb-2 transition-colors focus-within:border-[#f7f3ec]/60">
                <label
                  htmlFor="email"
                  className="mb-2 block text-[10px] uppercase tracking-[0.16em] text-[#f7f3ec]/50"
                >
                  {dict.contact.form.email}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full bg-transparent text-[#f7f3ec] outline-none placeholder:text-transparent"
                />
              </div>

              <div className="relative border-b border-[#f7f3ec]/20 pb-2 transition-colors focus-within:border-[#f7f3ec]/60">
                <label
                  htmlFor="phone"
                  className="mb-2 block text-[10px] uppercase tracking-[0.16em] text-[#f7f3ec]/50"
                >
                  {dict.contact.form.phone}
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className="w-full bg-transparent text-[#f7f3ec] outline-none placeholder:text-transparent"
                />
              </div>

              <div className="relative border-b border-[#f7f3ec]/20 pb-2 transition-colors focus-within:border-[#f7f3ec]/60 sm:col-span-2">
                <label
                  htmlFor="message"
                  className="mb-2 block text-[10px] uppercase tracking-[0.16em] text-[#f7f3ec]/50"
                >
                  {dict.contact.form.message}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="w-full resize-none bg-transparent text-[#f7f3ec] outline-none placeholder:text-transparent"
                />
              </div>

              <input
                type="hidden"
                name="_subject"
                value="New inquiry - Flamingo Trip"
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
                  className="inline-flex items-center justify-center border border-[#f7f3ec]/30 bg-transparent px-8 py-4 text-[10px] uppercase tracking-[0.16em] text-[#f7f3ec] transition hover:bg-[#f7f3ec] hover:text-[#111111]"
                >
                  {dict.contact.form.submit}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}