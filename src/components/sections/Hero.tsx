export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-black text-white">
      <div
        className="absolute inset-0 scale-[1.02] bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1800&q=80')",
        }}
      />

      <div className="absolute inset-0 bg-black/56" />

      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.72),rgba(0,0,0,0.28),rgba(0,0,0,0.58))]" />

      <div className="container-site relative z-10 flex min-h-screen items-center pt-28 pb-16 md:pt-32 md:pb-20">
        <div className="max-w-3xl">
          <span className="inline-block border border-white/20 bg-white/10 px-3 py-2 text-[11px] uppercase tracking-[0.22em] text-white/90">
            Flamingo Trip
          </span>

          <h1 className="mt-6 max-w-[820px] text-[42px] font-medium leading-[0.95] tracking-tight sm:text-6xl md:mt-8 md:text-7xl xl:text-[84px]">
            Luxury European
            <br className="hidden sm:block" />
            travel, planned with
            <br className="hidden sm:block" />
            clarity and taste.
          </h1>

          <p className="mt-6 max-w-xl text-[15px] leading-7 text-white/78 sm:text-base sm:leading-8 md:mt-8 md:text-lg">
            Based in Fergana, we create refined journeys across Europe for
            travelers who want every detail handled beautifully.
          </p>

          <div className="mt-8 md:mt-10">
            <a href="#contact" className="btn-primary">
              Schedule a consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}