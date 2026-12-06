import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function StoryPage() {
  return (
    <div>
      {/* Banner */}
      <section className="relative overflow-hidden bg-[#3A0E14] py-20 text-[#FBF7F0]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{ backgroundImage: "url('/images/thekua/bg-pages.jpg')" }}
        />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D98A1C]">
            Our Story
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
            Born Around the Festive Hearth
          </h1>
          <p className="mt-4 text-base text-[#FBF7F0]/80 sm:text-lg">
            Swad &amp; Hearth is an artisan kitchen crafted to honor the
            warmth of Bihar’s Chhath Puja thekua and North India’s Holi gujiya.
          </p>
        </div>
      </section>

      {/* Narrative */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#3A0E14] sm:text-4xl">
              Carved Rosewood Moulds &amp; Unhurried Mornings
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#2A1115]/80 sm:text-base">
              In traditional households along the Ganga, thekua is never just a snack —
              it is an offering of gratitude. Dough of coarse stone-milled wheat and
              melted jaggery is kneaded by hand, pressed onto a wooden sancha, and
              lowered into heavy iron kadhais brimming with fragrant A2 ghee.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#2A1115]/80 sm:text-base">
              At Swad &amp; Hearth, we preserve that exact cadence: no industrial
              extruders, no palm oil, and no shortcuts. Each batch is cooled on woven
              trays before being sealed in keepsake tins.
            </p>
            <Link
              to="/shop"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#8B1E2B] px-6 py-3 text-sm font-semibold text-[#FBF7F0] transition hover:bg-[#3A0E14]"
            >
              Taste the Heritage <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <img
              src="/images/thekua/kitchen-story-1.jpg"
              alt="Traditional kitchen preparation"
              className="aspect-[4/5] w-full rounded-2xl object-cover shadow-md"
            />
            <img
              src="/images/thekua/kitchen-packaging.jpg"
              alt="Hand-packed festive tins"
              className="aspect-[4/5] w-full rounded-2xl object-cover shadow-md sm:mt-8"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
