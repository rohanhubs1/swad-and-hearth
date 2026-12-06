import { Link } from 'react-router-dom';
import { ArrowRight, Award, Flame, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function HomePage() {
  const { products } = useStore();
  const featured = products.slice(0, 3);
  const combos = products.filter((p) => p.isCombo).slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#3A0E14] text-[#FBF7F0]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{ backgroundImage: "url('/images/thekua/bg-pattern.jpg')" }}
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D98A1C]/40 bg-[#D98A1C]/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#D98A1C]">
              <Sparkles className="h-3.5 w-3.5" />
              Hand-Pressed in Pure A2 Ghee
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Heirloom Thekua &amp; Festive Gujiya,{' '}
              <span className="italic text-[#D98A1C]">Crafted by Hand.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#FBF7F0]/85 sm:text-lg">
              Swad &amp; Hearth brings timeless Magadh &amp; Banaras kitchen craft to your
              table — stone-milled Sharbati wheat, organic sugarcane jaggery, and
              slow-simmered saffron mawa in small daily batches.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-[#D98A1C] px-7 py-3.5 text-sm font-bold text-[#3A0E14] shadow-lg transition hover:bg-[#FBF7F0]"
              >
                Shop Fresh Batches
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/our-story"
                className="inline-flex items-center gap-2 rounded-full border border-[#FBF7F0]/35 px-7 py-3.5 text-sm font-semibold text-[#FBF7F0] transition hover:border-[#D98A1C] hover:text-[#D98A1C]"
              >
                Read Our Story
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#FBF7F0]/15 pt-6 text-xs sm:text-sm">
              <div>
                <p className="font-display text-2xl font-bold text-[#D98A1C]">100%</p>
                <p className="text-[#FBF7F0]/75">Pure A2 Cow Ghee</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#D98A1C]">Zero</p>
                <p className="text-[#FBF7F0]/75">Refined Oil or Maida*</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#D98A1C]">48 hr</p>
                <p className="text-[#FBF7F0]/75">Small-Batch Dispatch</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl border border-[#D98A1C]/35 shadow-2xl">
              <img
                src="/images/thekua/thekua-gujiya-combo.jpg"
                alt="Swad & Hearth Royal Thekua and Gujiya Celebration Box"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#3A0E14] via-[#3A0E14]/70 to-transparent p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#D98A1C]">
                  Signature Festive Pairing
                </p>
                <p className="font-display text-2xl font-bold text-[#FBF7F0]">
                  Royal Thekua &amp; Kesar Mawa Gujiya
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Props Strip */}
      <section className="border-b border-[#3A0E14]/10 bg-[#F3EAD8]/60">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="flex items-start gap-3.5">
            <div className="rounded-xl bg-[#3A0E14] p-2.5 text-[#D98A1C]">
              <Flame className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-[#3A0E14]">
                Slow Iron-Kadhai Roast
              </h3>
              <p className="text-xs text-[#2A1115]/75">
                Cooked in small batches for an unmistakable caramelized crunch.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <div className="rounded-xl bg-[#3A0E14] p-2.5 text-[#D98A1C]">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-[#3A0E14]">
                Wooden Sancha Pressed
              </h3>
              <p className="text-xs text-[#2A1115]/75">
                Hand-carved motifs inspired by traditional Chhath &amp; festive kitchens.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <div className="rounded-xl bg-[#3A0E14] p-2.5 text-[#D98A1C]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-[#3A0E14]">
                Moisture-Locked Tins
              </h3>
              <p className="text-xs text-[#2A1115]/75">
                Sealed immediately after cooling to stay crisp for up to 21 days.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <div className="rounded-xl bg-[#3A0E14] p-2.5 text-[#D98A1C]">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-[#3A0E14]">
                Pan-India Express Dispatch
              </h3>
              <p className="text-xs text-[#2A1115]/75">
                Use promo <span className="font-bold text-[#8B1E2B]">SWAD10</span> for 10%
                off your basket.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Classics */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B1E2B]">
              From the Hearth
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#3A0E14] sm:text-4xl">
              Signature Thekua &amp; Gujiya
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8B1E2B] hover:text-[#3A0E14]"
          >
            View all products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Story Teaser */}
      <section className="bg-[#3A0E14] text-[#FBF7F0]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="grid grid-cols-2 gap-4">
            <img
              src="/images/thekua/homemade-batch.jpg"
              alt="Freshly fried thekua batch"
              className="aspect-[4/5] w-full rounded-2xl object-cover shadow-lg"
            />
            <img
              src="/images/thekua/kitchen-story-1.jpg"
              alt="Artisan kitchen preparation"
              className="mt-8 aspect-[4/5] w-full rounded-2xl object-cover shadow-lg"
            />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D98A1C]">
              Our Heritage
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
              Warmth of a Family Kitchen, Packed for Modern Gifting
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#FBF7F0]/80 sm:text-base">
              What began as a seasonal Chhath Puja and Holi ritual became Swad &amp;
              Hearth — an artisan kitchen celebrating unhurried Indian mithai.
              Every disc of dough is pressed by hand against carved rosewood moulds and
              never rushed.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/our-story"
                className="rounded-full bg-[#D98A1C] px-6 py-2.5 text-sm font-bold text-[#3A0E14] transition hover:bg-[#FBF7F0]"
              >
                Explore Our Story
              </Link>
              <Link
                to="/ingredients"
                className="rounded-full border border-[#FBF7F0]/30 px-6 py-2.5 text-sm font-semibold text-[#FBF7F0] transition hover:border-[#D98A1C]"
              >
                See Our Ingredients
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Festive Gift Combos */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B1E2B]">
              Curated Assortments
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#3A0E14] sm:text-4xl">
              Festive Combos &amp; Tasting Boxes
            </h2>
          </div>
          <Link
            to="/shop?category=Gift%20Combos"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8B1E2B] hover:text-[#3A0E14]"
          >
            Shop all combos <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {combos.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
