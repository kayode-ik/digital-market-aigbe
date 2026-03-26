import smedia1 from "../../assets/images/smedia1.svg";
import smedia2 from "../../assets/images/smedia2.svg";
import smedia3 from "../../assets/images/smedia3.svg";

const blogPosts = [
  {
    category: "Marketing",
    date: "October 19, 2024",
    title: "How digital campaigns help brands grow faster online",
    excerpt:
      "Learn how targeted campaigns, strong messaging, and data-driven decisions can improve reach and conversions.",
    image: smedia1,
  },
  {
    category: "Strategy",
    date: "October 22, 2024",
    title: "Why content strategy matters for long-term business success",
    excerpt:
      "A solid content strategy helps brands stay consistent, relevant, and valuable to the right audience.",
    image: smedia2,
  },
  {
    category: "Social Media",
    date: "October 25, 2024",
    title: "Building audience trust through consistent social presence",
    excerpt:
      "Consistency across channels can improve engagement, visibility, and customer confidence over time.",
    image: smedia3,
  },
];

function BlogSection() {
  return (
    <section className="bg-[#f7f8f3] py-16 text-[#1c1c1c] sm:py-20 lg:py-24">
      <div className="mx-auto max-w-300 px-4 sm:px-6 lg:px-10">
        {/* Top content */}
        <div className="mx-auto max-w-190 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#9fb23a] sm:text-base">
            Latest Articles
          </p>

          <h2 className="text-3xl font-bold leading-tight text-[#181818] sm:text-4xl lg:text-5xl">
            Insights and tips from our marketing blog
          </h2>

          <p className="mt-6 text-base leading-7 text-[#666] sm:text-lg sm:leading-8">
            Explore useful marketing ideas, growth strategies, and digital
            insights to help your business stay ahead online.
          </p>
        </div>

        {/* Blog cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {blogPosts.map((post) => (
            <article
              key={post.title}
              className="overflow-hidden rounded-[28px] border border-[#eceee4] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)]"
            >
              {/* Image placeholder */}
              <div className="flex aspect-16/10 items-center justify-center bg-[#e9eedc] text-center">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap items-center gap-3 text-sm text-[#7b7b7b]">
                  <span className="rounded-full bg-[#f3f6e8] px-3 py-1 font-medium text-[#7d8d3d]">
                    {post.category}
                  </span>
                  <span>{post.date}</span>
                </div>

                <h3 className="mt-5 text-xl font-semibold leading-snug text-[#181818] sm:text-2xl">
                  {post.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#666] sm:text-base">
                  {post.excerpt}
                </p>

                <button className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#9fb23a] transition hover:text-[#85972f] sm:text-base">
                  Read More
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BlogSection;
