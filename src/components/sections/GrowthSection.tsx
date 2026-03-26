import socialImage from "../../assets/images/socialMd.svg";

const GrowthSection = () => {
    return (
        <section className="bg-[#f7f8f3] py-16 text-[#1c1c1c] sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-300 gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-10">
            {/* Image / Mockup Side */}
            <div className="relative order-2 lg:order-1">
              <div className="absolute -left-4 top-8 h-24 w-24 rounded-full bg-accent/15 blur-2xl sm:h-32 sm:w-32" />
              <div className="absolute -right-2 bottom-8 h-20 w-20 rounded-full bg-[#d9e4a3] blur-2xl sm:h-28 sm:w-28" />
    
              <div className="relative overflow-hidden rounded-[28px] bg-white p-4 shadow-[0_20px_60px_rgba(0,0,0,0.08)] sm:p-6">
                <div className="flex aspect-4/3 items-center justify-center rounded-[22px] border border-dashed border-[#d9dfc7] bg-[#eef2e3] text-center">
                  <div className="">
                    <img
                      src={socialImage}
                      alt="Social media growth"
                      className="h-full w-full rounded-[22px] object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
    
            {/* Text Side */}
            <div className="order-1 max-w-135 lg:order-2">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#9fb23a] sm:text-base">
                Social Media
              </p>
    
              <h2 className="text-3xl font-bold leading-tight text-[#181818] sm:text-4xl lg:text-5xl">
                Expand your digital presence and grow your audience
              </h2>
    
              <p className="mt-6 text-base leading-7 text-[#666] sm:text-lg sm:leading-8">
                We help brands build stronger online visibility through strategic
                campaigns, engaging content, and performance-focused digital
                marketing solutions tailored to business growth.
              </p>
    
              <button className="mt-8 rounded-full bg-accent px-8 py-4 text-sm font-semibold text-white transition hover:bg-accent-hover sm:px-10 sm:text-base">
                Get Started
              </button>
            </div>
          </div>
        </section>
      );
}

export default GrowthSection