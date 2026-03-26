import '../../styles/hero.css'

function Hero() {
  return (
    <section className="hero-section relative overflow-hidden">
      <div className="hero-grid" />
      <div className="hero-glow" />
      <div className="hero-bottom-shape" />

      {/* Decorative left shape */}
      <div className="absolute bottom-0 left-0 z-20 hidden md:block">
        <div className="relative h-80 w-55 lg:h-95 lg:w-70">
          <div className="h-70 w-22.5 bg-linear-to-b from-[#7aa6ff] to-[#4f69db] lg:h-80" />
          <div className="absolute bottom-0 left-0 h-16.25 w-22.5 bg-[#6fd140]" />
          <div className="absolute bottom-0 left-22.5 h-11.25 w-27.5 bg-[#f5a126] lg:w-32.5" />
          <div className="absolute left-0 -top-5.5 h-5.5 w-22.5 bg-[#8db7ff]" />
        </div>
      </div>

      {/* Decorative right shape */}
      <div className="absolute bottom-0 right-0 z-20 hidden md:block">
        <div className="relative h-65 w-45 lg:h-80 lg:w-57.5">
          <div className="absolute bottom-0 right-0 h-45 w-27.5 bg-[#f0a33a] lg:h-55 lg:w-32.5" />
          <div className="absolute bottom-0 right-26.25 h-17.5 w-17.5 bg-[#7cdf48] lg:right-31.25" />
        </div>
      </div>

      <div className="relative z-30 mx-auto flex min-h-screen max-w-300 flex-col items-center justify-center px-4 pb-20 pt-28 text-center sm:px-6 sm:pt-32 lg:px-10">
        {/* Top small title */}
        <div className="mb-6 flex items-center gap-4 sm:mb-8 sm:gap-6">
          <span className="hidden h-0.5 w-10 bg-white/30 sm:block md:w-16" />
          <p className="text-xl font-semibold text-white/90 sm:text-2xl md:text-3xl">
            The Best
          </p>
          <span className="hidden h-0.5 w-10 bg-white/30 sm:block md:w-16" />
        </div>

        {/* Main heading */}
        <h1 className="max-w-237.5 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[96px] lg:leading-none">
          Digital Marketing
        </h1>

        {/* Underline */}
        <div className="mb-6 mt-2 w-50 sm:w-70 md:w-90 lg:mb-8 lg:w-105">
          <svg
            viewBox="0 0 420 20"
            className="w-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2 10C18 2 34 18 50 10C66 2 82 18 98 10C114 2 130 18 146 10C162 2 178 18 194 10C210 2 226 18 242 10C258 2 274 18 290 10C306 2 322 18 338 10C354 2 370 18 386 10C402 2 418 18 418 10"
              stroke="#b8d63c"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Description */}
        <p className="max-w-190 px-2 text-base leading-7 text-white/65 sm:text-lg sm:leading-8 md:text-xl md:leading-9">
          Completely synergize resource taxing relationships via premier niche
          markets. Professionally cultivate one-to-one customer
        </p>

        {/* CTA */}
        <button className="mt-10 rounded-full bg-[#b8d63c] px-8 py-4 text-base font-semibold text-white shadow-[0_10px_30px_rgba(184,214,60,0.25)] transition hover:scale-[1.02] hover:bg-[#a9c730] sm:mt-12 sm:px-10 sm:text-lg md:px-12 md:py-5 md:text-xl">
          Get Started
        </button>
      </div>
    </section>
  )
}

export default Hero