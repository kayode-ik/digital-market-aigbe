import '../../styles/hero.css' // reuse grid + glow

function SubscribeSection() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
      <div className="mx-auto max-w-300">
        <div className="relative overflow-hidden rounded-4xl bg-[#1f3b34] px-6 py-12 text-white sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          
          {/* Background grid */}
          <div className="hero-grid opacity-20" />
          <div className="hero-glow opacity-40" />

          {/* LEFT decorative block */}
          <div className="absolute top-0 left-0 hidden md:block">
            <div className="relative h-45 w-30">
              <div className="absolute top-0 left-0 h-20 w-15 bg-[#6fd140]" />
              <div className="absolute top-20 left-0 h-25 w-15 bg-[#f5a126]" />
              <div className="absolute top-15 left-15 h-15 w-15 bg-[#9be06a]" />
            </div>
          </div>

          {/* RIGHT decorative blocks */}
          <div className="absolute bottom-0 right-0 hidden md:block">
            <div className="relative h-50 w-55">
              <div className="absolute bottom-0 right-0 h-30 w-30 bg-[#6fd140]" />
              <div className="absolute bottom-0 right-30 h-30 w-30 bg-[#f5a126]" />
              <div className="absolute bottom-30 right-10 h-40 w-30 bg-[#6c8cff]" />
            </div>
          </div>

          {/* Content */}
          <div className="relative z-10 max-w-162.5">
            <h2 className="text-2xl font-semibold leading-snug sm:text-3xl lg:text-4xl">
              Subscribe to get information, latest news and other interesting offers about
            </h2>

            {/* Logo inline */}
            <div className="mt-6 flex items-center gap-3">
              <div className="grid grid-cols-2 gap-1">
                <span className="h-3 w-3 rounded-full bg-accent" />
                <span className="h-3 w-3 rounded-full bg-white/80" />
                <span className="h-3 w-3 rounded-full bg-white/80" />
                <span className="h-3 w-3 rounded-full bg-accent" />
              </div>

              <span className="text-xl font-bold">markethink</span>
            </div>

            {/* Form */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <input
                type="email"
                placeholder="Your email"
                className="h-14 w-full rounded-full bg-white px-6 text-[#1c1c1c] outline-none"
              />

              <button className="h-14 rounded-full bg-accent px-10 font-semibold text-white transition hover:bg-accent-hover">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SubscribeSection