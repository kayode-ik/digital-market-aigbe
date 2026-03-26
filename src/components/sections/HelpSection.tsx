const helpItems = [
    {
      step: '01',
      title: 'Research & Discovery',
      description:
        'We learn about your brand, target audience, goals, and current digital presence before building the right strategy.',
    },
    {
      step: '02',
      title: 'Strategy Development',
      description:
        'Our team creates a tailored marketing plan that aligns with your objectives and focuses on measurable growth.',
    },
    {
      step: '03',
      title: 'Execution & Optimization',
      description:
        'We launch, monitor, and refine campaigns continuously to improve engagement, reach, and conversion results.',
    },
  ]
  
  function HelpSection() {
    return (
      <section className="bg-white py-16 text-[#1c1c1c] sm:py-20 lg:py-24">
        <div className="mx-auto max-w-300 px-4 sm:px-6 lg:px-10">
          {/* Top Content */}
          <div className="mx-auto max-w-190 text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#9fb23a] sm:text-base">
              How Can We Help You
            </p>
  
            <h2 className="text-3xl font-bold leading-tight text-[#181818] sm:text-4xl lg:text-5xl">
              We follow a simple process to grow your business
            </h2>
  
            <p className="mt-6 text-base leading-7 text-[#666] sm:text-lg sm:leading-8">
              Our approach combines planning, creativity, and performance to help
              your business reach the right audience and achieve lasting digital
              growth.
            </p>
          </div>
  
          {/* Cards */}
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {helpItems.map((item) => (
              <div
                key={item.step}
                className="group rounded-[28px] border border-[#eceee4] bg-[#f9faf5] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)] sm:p-8"
              >
                {/* Step badge */}
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-lg font-bold text-white">
                  {item.step}
                </div>
  
                <h3 className="text-xl font-semibold text-[#181818] sm:text-2xl">
                  {item.title}
                </h3>
  
                <p className="mt-4 text-sm leading-7 text-[#666] sm:text-base">
                  {item.description}
                </p>
  
                <div className="mt-6 h-0.5 w-16 bg-accent/40 transition duration-300 group-hover:w-24" />
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }
  
  export default HelpSection