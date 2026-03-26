const services = [
    {
      title: 'Content Strategy',
      description:
        'All our content marketing service packages include a custom content strategy.',
      highlighted: false,
    },
    {
      title: 'Content Development',
      description:
        'We create some content calendar for your company’s must-share content.',
      highlighted: true,
    },
    {
      title: 'Content Creation',
      description:
        'Experienced in copywriting and marketing team begins creating content.',
      highlighted: false,
    },
    {
      title: 'Content Optimization',
      description:
        'Your content marketing management services also include SEO.',
      highlighted: false,
    },
  ]
  
  function ServicesSection() {
    return (
      <section className="bg-white py-16 text-[#1c1c1c] sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-300 gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-16 lg:px-10">
          {/* Left Content */}
          <div className="max-w-130">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#9fb23a] sm:text-base">
              What We Do
            </p>
  
            <h2 className="max-w-120 text-3xl font-bold leading-tight text-[#181818] sm:text-4xl lg:text-5xl">
              We provide the best digital services
            </h2>
  
            <p className="mt-6 max-w-125 text-base leading-7 text-[#666] sm:text-lg sm:leading-8">
              Dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit
              aspernatur aut odit aut fugit, sed quia.
            </p>
  
            <button className="mt-8 rounded-full bg-accent px-8 py-4 text-sm font-semibold text-white transition hover:bg-accent-hover sm:px-10 sm:text-base">
              Discover More
            </button>
          </div>
  
          {/* Right Cards */}
          <div className="grid gap-5 sm:grid-cols-2">
            {services.map((service) => (
              <div
                key={service.title}
                className={`rounded-3xl border p-6 shadow-sm transition duration-300 hover:-translate-y-1 ${
                  service.highlighted
                    ? 'border-accent bg-accent text-white shadow-[0_20px_50px_rgba(184,207,75,0.25)]'
                    : 'border-[#f0f0f0] bg-white text-[#1c1c1c]'
                }`}
              >
                {/* Icon Placeholder */}
                <div
                  className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl text-xl font-bold ${
                    service.highlighted
                      ? 'bg-white/20 text-white'
                      : 'bg-[#f5f7ef] text-[#9fb23a]'
                  }`}
                >
                  ✦
                </div>
  
                <h3
                  className={`text-xl font-semibold ${
                    service.highlighted ? 'text-white' : 'text-[#171717]'
                  }`}
                >
                  {service.title}
                </h3>
  
                <p
                  className={`mt-4 text-sm leading-7 sm:text-base ${
                    service.highlighted ? 'text-white/85' : 'text-[#666]'
                  }`}
                >
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }
  
  export default ServicesSection