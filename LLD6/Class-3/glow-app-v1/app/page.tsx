import SlideShow from '@/components/SlideShow';

function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-stone-50 text-stone-900">

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-16 md:py-24">

        <div className="flex flex-col md:flex-row items-center justify-between gap-12">

          {/* Left Section */}
          <div className="max-w-xl text-center md:text-left">

            <span className="inline-block mb-6 rounded-full bg-orange-100 px-4 py-2 text-sm font-medium text-orange-700">
              ✨ A little inspiration every day
            </span>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
              Welcome to
              <span className="block text-orange-500">
                glow.
              </span>
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-stone-500">
              Discover something beautiful, explore new ideas,
              and find inspiration in the little things.
            </p>

            <div className="mt-8 flex flex-wrap justify-center md:justify-start gap-4">
              <a
                href="#explore"
                className="rounded-full bg-orange-500 px-7 py-3 text-white font-medium hover:bg-orange-600 transition-colors"
              >
                Get Started →
              </a>

              <a
                href="#about"
                className="rounded-full border border-stone-300 px-7 py-3 font-medium hover:bg-stone-100 transition-colors"
              >
                Learn More
              </a>
            </div>

          </div>

          {/* Right Section */}
          <div
            id="explore"
            className="w-full md:w-1/2 max-w-lg"
          >
            <div className="rounded-3xl border border-stone-200 bg-white p-3 shadow-xl shadow-stone-200/50">
              <SlideShow />
            </div>
          </div>

        </div>

        <div
          id="about"
          className="mt-24 border-t border-stone-200 pt-8 text-center"
        >
          <p className="text-sm text-stone-500">
            Find your inspiration. Discover your glow.
          </p>
        </div>

      </main>

    </div>
  );
}

export default HomePage;
