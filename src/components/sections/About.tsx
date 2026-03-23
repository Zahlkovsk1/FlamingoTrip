export default function About() {
    return (
        <section id="about" className="scroll-mt-24 bg-[#f5f2eb] py-20 md:py-28">
            <div className="container-site grid gap-10 md:grid-cols-2 md:items-center md:gap-16">
                <div>
                    <div
                        className="aspect-[4/5] w-full bg-cover bg-center"
                        style={{
                            backgroundImage:
                                "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80')",
                        }}
                    />
                </div>

                <div className="max-w-xl">
                    <span className="eyebrow">About the agency</span>

                    <h2 className="mt-5 text-[38px] font-medium leading-[1] tracking-tight text-[#111111] sm:text-5xl md:text-6xl">
                        Bringing Europe
                        <br />
                        closer, with calm and
                        <br />
                        precision.
                    </h2>

                    <p className="mt-6 text-base leading-7 text-[#5f5a52] sm:text-lg sm:leading-8">
                        We are a Fergana-based travel agency focused on thoughtfully planned
                        European journeys for travelers who value comfort, clarity, and
                        personal attention.
                    </p>

                    <p className="mt-5 text-base leading-7 text-[#5f5a52] sm:text-lg sm:leading-8">
                        From destination selection and route planning to hotel style,
                        transfers, and travel rhythm, we shape each trip to feel seamless
                        from beginning to end.
                    </p>

                    <div className="mt-8">
                        <a href="#contact" className="btn-secondary">
                            Learn more
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}