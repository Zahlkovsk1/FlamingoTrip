const trips = [
    {
        title: "Exclusive Alpine Retreat Weekend",
        price: "from €799",
        description:
            "A refined mountain escape with elegant stays, panoramic views, and a slower travel rhythm.",
        image:
            "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80",
    },
    {
        title: "Enchanted Rome Evening Journey",
        price: "from €149",
        description:
            "Discover Rome through warm twilight walks, intimate dining, and timeless architectural beauty.",
        image:
            "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80",
    },
    {
        title: "Santorini Sunset Escape",
        price: "from €1,200",
        description:
            "A carefully paced island experience with iconic views, boutique comfort, and unforgettable evenings.",
        image:
            "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80",
    },
];

export default function FeaturedTrips() {
    return (
        <section id="destinations" className="scroll-mt-24 bg-[#f5f2eb] py-20 md:py-28">
            <div className="container-site">
                <div className="mb-10 max-w-3xl md:mb-14">
                    <span className="eyebrow">Travel EU</span>

                    <h2 className="mt-5 text-[38px] font-medium leading-[1] tracking-tight text-[#111111] sm:text-5xl md:text-6xl">
                        Curated journeys for
                        <br />
                        travelers who prefer
                        <br />
                        quality over noise.
                    </h2>

                    <p className="mt-5 max-w-2xl text-base leading-7 text-[#5f5a52] sm:text-lg sm:leading-8">
                        A first selection of premium European experiences, shaped for
                        comfort, style, and smooth planning from Uzbekistan.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                    {trips.map((trip) => (
                        <article
                            key={trip.title}
                            className="group transition-transform duration-300 hover:-translate-y-1"
                        >
                            <div className="overflow-hidden bg-[#ebe6de]">
                                <div
                                    className="aspect-[4/5] bg-cover bg-center transition duration-700 group-hover:scale-[1.04]"
                                    style={{ backgroundImage: `url('${trip.image}')` }}
                                />
                            </div>

                            <div className="border-b border-black/8 pb-6 pt-5">
                                <div className="flex items-start justify-between gap-4">
                                    <h3 className="max-w-[18ch] text-xl font-medium leading-snug tracking-tight text-[#111111] sm:text-2xl">
                                        {trip.title}
                                    </h3>
                                    <span className="shrink-0 text-sm text-[#6b675f]">
                                        {trip.price}
                                    </span>
                                </div>

                                <p className="mt-3 max-w-md text-[15px] leading-7 text-[#5f5a52] sm:text-base">
                                    {trip.description}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}