const logos = [
  "logoipsum",
  "logoipsum",
  "logoipsum",
  "logoipsum",
  "logoipsum",
  "logoipsum",
];

function LogoStrip() {
  return (
    //   <section className="relative z-40 bg-[#0f2621] py-10 sm:py-12">
    <section className="relative z-40 border-t border-white/5 bg-[#0f2621] py-10 sm:py-12">
      <div className="mx-auto max-w-300 px-4 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 md:gap-16 lg:justify-between">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="flex items-center justify-center text-white/40 transition hover:text-white/70"
            >
              {/* Placeholder logo */}
              <span className="text-lg font-semibold tracking-wide sm:text-xl md:text-2xl">
                {logo}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LogoStrip;
