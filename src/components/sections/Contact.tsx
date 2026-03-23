export default function Contact() {
    return (
        <section id="contact" className="scroll-mt-24 bg-[#f5f2eb] py-20 md:py-28">
            <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
                <div>
                    <span className="eyebrow">Schedule a consultation</span>

                    <h2 className="mt-5 text-[38px] font-medium leading-[1] tracking-tight text-[#111111] sm:text-5xl md:text-6xl">
                        Let’s plan your
                        <br />
                        next European journey.
                    </h2>

                    <p className="mt-6 max-w-xl text-base leading-7 text-[#5f5a52] sm:text-lg sm:leading-8">
                        Tell us where you want to go, what kind of experience you want, and
                        how you like to travel. We’ll help shape the right route, pace, and
                        style for your trip.
                    </p>

                    <div
                        className="mt-10 aspect-[4/5] w-full bg-cover bg-center"
                        style={{
                            backgroundImage:
                                "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80')",
                        }}
                    />
                </div>

                <div className="rounded-[28px] border border-black/8 bg-[#f8f5ef] p-6 shadow-[0_10px_30px_rgba(0,0,0,0.03)] sm:p-8 md:p-10">
                    <form
                        action="https://formspree.io/f/mqeyojwl"
                        method="POST"
                        className="space-y-6"
                    >
                        <div className="grid gap-6 md:grid-cols-2">
                            <div>
                                <label
                                    htmlFor="firstName"
                                    className="mb-2 block text-sm text-[#111111]"
                                >
                                    First name
                                </label>
                                <input
                                    id="firstName"
                                    name="firstName"
                                    type="text"
                                    required
                                    className="w-full border-b border-black/20 bg-transparent py-3 outline-none transition focus:border-black/50 placeholder:text-[#8a847b]"
                                    placeholder="Your first name"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="lastName"
                                    className="mb-2 block text-sm text-[#111111]"
                                >
                                    Last name
                                </label>
                                <input
                                    id="lastName"
                                    name="lastName"
                                    type="text"
                                    className="w-full border-b border-black/20 bg-transparent py-3 outline-none transition focus:border-black/50 placeholder:text-[#8a847b]"
                                    placeholder="Your last name"
                                />
                            </div>
                        </div>

                        <div>
                            <label
                                htmlFor="email"
                                className="mb-2 block text-sm text-[#111111]"
                            >
                                Email
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                className="w-full border-b border-black/20 bg-transparent py-3 outline-none transition focus:border-black/50 placeholder:text-[#8a847b]"
                                placeholder="you@example.com"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="phone"
                                className="mb-2 block text-sm text-[#111111]"
                            >
                                Phone / Telegram / WhatsApp
                            </label>
                            <input
                                id="phone"
                                name="phone"
                                type="text"
                                className="w-full border-b border-black/20 bg-transparent py-3 outline-none transition focus:border-black/50 placeholder:text-[#8a847b]"
                                placeholder="+998 ..."
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="subject"
                                className="mb-2 block text-sm text-[#111111]"
                            >
                                Subject
                            </label>
                            <input
                                id="subject"
                                name="subject"
                                type="text"
                                className="w-full border-b border-black/20 bg-transparent py-3 outline-none transition focus:border-black/50 placeholder:text-[#8a847b]"
                                placeholder="Trip idea, destination, dates..."
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="message"
                                className="mb-2 block text-sm text-[#111111]"
                            >
                                Message
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                rows={6}
                                required
                                className="w-full border-b border-black/20 bg-transparent py-3 outline-none transition focus:border-black/50 placeholder:text-[#8a847b]"
                                placeholder="Tell us about the kind of journey you want."
                            />
                        </div>

                        <input type="hidden" name="_subject" value="New Flamingo Travel inquiry" />
                        <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />

                        <div className="pt-2">
                            <button type="submit" className="btn-secondary">
                                Request consultation
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}