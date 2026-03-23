import { Instagram, Send } from "lucide-react";

export default function Footer() {
    return (
        <footer className="border-t border-black/8 bg-[#ece7de]">
            <div className="container-site py-16 md:py-20">
                <div className="grid gap-12 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
                    <div>
                        <h3 className="text-4xl font-medium tracking-tight text-[#111111] md:text-6xl">
                            Flamingo Travel
                        </h3>

                        <p className="mt-5 max-w-sm text-base leading-7 text-[#5f5a52] md:text-lg md:leading-8">
                            Curated European journeys designed with calm, clarity, and
                            attention to detail.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-2xl font-medium text-[#111111]">Location</h4>

                        <p className="mt-5 text-base leading-7 text-[#5f5a52] md:text-lg md:leading-8">
                            Farabiy Street
                            <br />
                            Fergana, Uzbekistan
                        </p>
                    </div>

                    <div>
                        <h4 className="text-2xl font-medium text-[#111111]">Contact</h4>

                        <p className="mt-5 text-base leading-7 text-[#5f5a52] md:text-lg md:leading-8">
                            hello@flamingotravel.com
                            <br />
                            +998 90 123 45 67
                        </p>

                        <div className="mt-6 flex flex-wrap gap-3">
                            <a
                                href="https://instagram.com/youragency"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-full border border-black/12 px-4 py-3 text-sm text-[#111111] transition hover:bg-black/5"
                            >
                                <Instagram size={16} />
                                <span>Instagram</span>
                            </a>

                            <a
                                href="https://t.me/youragency"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-full border border-black/12 px-4 py-3 text-sm text-[#111111] transition hover:bg-black/5"
                            >
                                <Send size={16} />
                                <span>Telegram</span>
                            </a>
                        </div>
                    </div>
                </div>

                <div className="mt-14 border-t border-black/8 pt-6 md:mt-16 md:pt-8">
                    <div className="flex flex-col gap-3 text-sm text-[#6b675f] md:flex-row md:items-center md:justify-between">
                        <p>© 2026 Flamingo Travel. All rights reserved.</p>

                        <div className="flex items-center gap-5">
                            <a href="/privacy" className="transition hover:text-[#111111]">
                                Privacy Policy
                            </a>
                            <a href="/terms" className="transition hover:text-[#111111]">
                                Terms
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}