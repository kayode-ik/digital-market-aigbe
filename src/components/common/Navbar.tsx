const navLinks = ['Features', 'Pricing', 'About', 'Contact Us']

function Navbar() {
  return (
    <header className="absolute left-0 top-0 z-50 w-full">
      <div className="mx-auto flex max-w-300 items-center justify-between px-4 py-5 sm:px-6 lg:px-10">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="grid grid-cols-2 gap-1">
            <span className="h-3 w-3 rounded-full bg-[#d7ef62]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/90" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#d7ef62]" />
            <span className="h-3 w-3 rounded-full bg-white/90" />
          </div>

          <span className="text-xl font-bold tracking-tight text-white sm:text-2xl">
            AigbeDigital
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="text-sm font-medium text-white/85 transition hover:text-[#d7ef62] xl:text-base"
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <button className="hidden rounded-full border border-[#a8bb59]/40 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/10 sm:inline-flex lg:px-7 lg:text-base">
            Free Trial
          </button>

          {/* Mobile Menu Button */}
          <button
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white lg:hidden"
            aria-label="Open menu"
          >
            <span className="flex flex-col gap-1.5">
              <span className="block h-0.5 w-5 bg-white" />
              <span className="block h-0.5 w-5 bg-white" />
              <span className="block h-0.5 w-5 bg-white" />
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar