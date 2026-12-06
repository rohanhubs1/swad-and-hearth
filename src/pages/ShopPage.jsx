import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Heart, Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import ProductCard from '../components/ProductCard';
import FlavorQuiz from '../components/FlavorQuiz';
import { useStore } from '../context/StoreContext';

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, wishlist } = useStore();

  const initialCategory = searchParams.get('category') || 'All';
  const initialWishlistOnly = searchParams.get('wishlist') === 'true';

  const [activeCategory, setActiveCategory] = useState(
    CATEGORIES.includes(initialCategory) ? initialCategory : 'All'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlistOnly, setWishlistOnly] = useState(initialWishlistOnly);
  const [sortBy, setSortBy] = useState('featured');

  const filteredProducts = useMemo(() => {
    let list = products.filter((p) => {
      const matchesCategory =
        activeCategory === 'All' || p.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.ingredients.some((i) => i.toLowerCase().includes(q));
      const matchesWishlist = !wishlistOnly || wishlist.includes(p.id);
      return matchesCategory && matchesSearch && matchesWishlist;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.variants[0].price - b.variants[0].price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.variants[0].price - a.variants[0].price);
    } else if (sortBy === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [products, activeCategory, searchQuery, wishlistOnly, sortBy, wishlist]);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === 'All') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B1E2B]">
          Artisan Mithai Store
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold text-[#3A0E14] sm:text-5xl">
          Shop Thekua, Gujiya &amp; Gift Combos
        </h1>
        <p className="mt-3 text-sm text-[#2A1115]/75 sm:text-base">
          Choose from 250g, 500g, and 1kg packs or festive combo boxes. All items are
          prepared in small batches and dispatched fresh.
        </p>
      </div>

      {/* Interactive Flavor Quiz */}
      <div className="mt-8">
        <FlavorQuiz />
      </div>

      {/* Filters & Search Bar */}
      <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-[#3A0E14]/10 bg-white p-4 shadow-xs lg:flex-row lg:items-center lg:justify-between">
        {/* Category pills */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                activeCategory === cat
                  ? 'bg-[#3A0E14] text-[#FBF7F0]'
                  : 'bg-[#FBF7F0] text-[#2A1115] hover:bg-[#F3EAD8]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search, wishlist toggle, sort */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:w-64 sm:flex-none">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#3A0E14]/50" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search flavors, ingredients..."
              className="w-full rounded-full border border-[#3A0E14]/15 bg-[#FBF7F0] py-2 pl-9 pr-8 text-xs text-[#2A1115] focus:border-[#8B1E2B] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#3A0E14]/50 hover:text-[#3A0E14]"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setWishlistOnly((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
              wishlistOnly
                ? 'border-[#8B1E2B] bg-[#8B1E2B] text-[#FBF7F0]'
                : 'border-[#3A0E14]/15 bg-[#FBF7F0] text-[#3A0E14] hover:border-[#8B1E2B]'
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${wishlistOnly ? 'fill-current' : ''}`} />
            Saved ({wishlist.length})
          </button>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#3A0E14]/15 bg-[#FBF7F0] px-3 py-1.5">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#3A0E14]/60" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              className="bg-transparent text-xs font-semibold text-[#3A0E14] focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {filteredProducts.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-dashed border-[#3A0E14]/20 bg-white/60 p-12 text-center">
          <h3 className="font-display text-2xl font-bold text-[#3A0E14]">
            No matching sweets found
          </h3>
          <p className="mt-2 text-sm text-[#2A1115]/70">
            Try clearing your search or switching back to all categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('All');
              setSearchQuery('');
              setWishlistOnly(false);
            }}
            className="mt-5 rounded-full bg-[#3A0E14] px-6 py-2.5 text-xs font-semibold text-[#FBF7F0]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
