import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const variant = product.variants[selectedIdx] || product.variants[0];
  const wishlisted = isWishlisted(product.id);
  const outOfStock = product.inStock === false;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#3A0E14]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D98A1C]/45 hover:shadow-lg">
      <div className="relative aspect-[16/10] overflow-hidden bg-[#F3EAD8] sm:aspect-[4/3]">
        <Link to={`/product/${product.slug}`} className="block h-full w-full">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
              outOfStock ? 'opacity-60 grayscale-[30%]' : ''
            }`}
          />
        </Link>

        {outOfStock ? (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-rose-900/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#FBF7F0] sm:left-3 sm:top-3 sm:px-3 sm:py-1 sm:text-[11px]">
            Out of Stock
          </span>
        ) : (
          product.badge && (
            <span className="absolute left-2.5 top-2.5 rounded-full bg-[#3A0E14]/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#FBF7F0] sm:left-3 sm:top-3 sm:px-3 sm:py-1 sm:text-[11px]">
              {product.badge}
            </span>
          )
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full shadow-sm transition sm:right-3 sm:top-3 sm:h-9 sm:w-9 ${
            wishlisted
              ? 'bg-[#8B1E2B] text-[#FBF7F0]'
              : 'bg-[#FBF7F0]/90 text-[#3A0E14] hover:bg-white'
          }`}
        >
          <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-[#8B1E2B] sm:text-xs">
          <span className="font-semibold uppercase tracking-wider">{product.category}</span>
          <span className="inline-flex items-center gap-1 font-medium text-[#2A1115]">
            <Star className="h-3.5 w-3.5 fill-[#D98A1C] text-[#D98A1C]" />
            {product.rating} <span className="text-[#2A1115]/50">({product.reviewsCount})</span>
          </span>
        </div>

        <Link to={`/product/${product.slug}`} className="mt-1.5 sm:mt-2">
          <h3 className="font-display text-xl font-bold leading-snug text-[#3A0E14] transition group-hover:text-[#8B1E2B] sm:text-2xl">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1 line-clamp-2 text-xs text-[#2A1115]/75 sm:mt-1.5 sm:text-sm">
          {product.subtitle}
        </p>

        {/* Pack weight / combo pills */}
        <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-4">
          {product.variants.map((v, idx) => (
            <button
              key={v.weight}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`rounded-lg border px-2 py-0.5 text-[11px] font-medium transition sm:px-2.5 sm:py-1 sm:text-xs ${
                idx === selectedIdx
                  ? 'border-[#3A0E14] bg-[#3A0E14] text-[#FBF7F0]'
                  : 'border-[#3A0E14]/15 bg-[#FBF7F0] text-[#2A1115] hover:border-[#D98A1C]'
              }`}
            >
              {v.weight.split(' ')[0]}
            </button>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-3.5 sm:pt-5">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-[#3A0E14]">₹{variant.price}</span>
              {variant.compareAt && (
                <span className="text-xs text-[#2A1115]/45 line-through">
                  ₹{variant.compareAt}
                </span>
              )}
            </div>
            <p className="text-[11px] text-[#2A1115]/60">{variant.pieces}</p>
          </div>

          <button
            type="button"
            disabled={outOfStock}
            onClick={() => addToCart(product, variant, 1)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#8B1E2B] px-4 py-2 text-xs font-semibold text-[#FBF7F0] shadow-sm transition hover:bg-[#3A0E14] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-[#D98A1C]" />
            {outOfStock ? 'Sold Out' : 'Add'}
          </button>
        </div>
      </div>
    </article>
  );
}
