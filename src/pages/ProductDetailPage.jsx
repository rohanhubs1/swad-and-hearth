import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Clock,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const { products, addToCart, toggleWishlist, isWishlisted } = useStore();
  const product = products.find((p) => p.slug === slug);

  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [activeImage, setActiveImage] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedVariantIdx(0);
      setActiveImage(product.image);
      setQuantity(1);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-4xl font-bold text-[#3A0E14]">
          Product not found
        </h1>
        <p className="mt-3 text-sm text-[#2A1115]/75">
          The sweet you are looking for may have sold out or moved.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#3A0E14] px-6 py-3 text-sm font-semibold text-[#FBF7F0]"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Shop
        </Link>
      </div>
    );
  }

  const variant = product.variants[selectedVariantIdx] || product.variants[0];
  const wishlisted = isWishlisted(product.id);
  const outOfStock = product.inStock === false;
  const related = products.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        to="/shop"
        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#8B1E2B] hover:text-[#3A0E14]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Shop
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        {/* Image gallery */}
        <div>
          <div className="overflow-hidden rounded-3xl border border-[#3A0E14]/10 bg-[#F3EAD8] shadow-md">
            <img
              src={activeImage || product.image}
              alt={product.name}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {product.gallery.map((imgUrl) => (
              <button
                key={imgUrl}
                type="button"
                onClick={() => setActiveImage(imgUrl)}
                className={`overflow-hidden rounded-xl border-2 transition ${
                  activeImage === imgUrl
                    ? 'border-[#8B1E2B]'
                    : 'border-transparent opacity-75 hover:opacity-100'
                }`}
              >
                <img
                  src={imgUrl}
                  alt={product.name}
                  className="aspect-[4/3] w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#F3EAD8] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#8B1E2B]">
              {product.category}
            </span>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#3A0E14]">
              <Star className="h-4 w-4 fill-[#D98A1C] text-[#D98A1C]" />
              {product.rating} ({product.reviewsCount} reviews)
            </span>
          </div>

          <h1 className="mt-3 font-display text-4xl font-bold text-[#3A0E14] sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-2 text-base text-[#2A1115]/75">{product.subtitle}</p>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-[#3A0E14]">₹{variant.price}</span>
            {variant.compareAt && (
              <span className="text-base text-[#2A1115]/45 line-through">
                ₹{variant.compareAt}
              </span>
            )}
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
              {variant.pieces}
            </span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[#2A1115]/85">
            {product.description}
          </p>

          {/* Pack weight / combo selector */}
          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3A0E14]">
              Select Pack Weight / Combo
            </p>
            <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
              {product.variants.map((v, idx) => (
                <button
                  key={v.weight}
                  type="button"
                  onClick={() => setSelectedVariantIdx(idx)}
                  className={`rounded-xl border p-3 text-left transition ${
                    idx === selectedVariantIdx
                      ? 'border-[#3A0E14] bg-[#3A0E14] text-[#FBF7F0]'
                      : 'border-[#3A0E14]/15 bg-white text-[#2A1115] hover:border-[#D98A1C]'
                  }`}
                >
                  <p className="text-sm font-bold">{v.weight}</p>
                  <p
                    className={`mt-0.5 text-xs ${
                      idx === selectedVariantIdx ? 'text-[#D98A1C]' : 'text-[#8B1E2B]'
                    }`}
                  >
                    ₹{v.price} · {v.pieces}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Quantity + Add to cart + Wishlist */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center rounded-full border border-[#3A0E14]/20 bg-white px-2 py-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-2 text-[#3A0E14] hover:text-[#8B1E2B]"
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="min-w-8 text-center text-sm font-bold text-[#3A0E14]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="p-2 text-[#3A0E14] hover:text-[#8B1E2B]"
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              disabled={outOfStock}
              onClick={() => addToCart(product, variant, quantity)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#8B1E2B] px-7 py-3.5 text-sm font-semibold text-[#FBF7F0] shadow-md transition hover:bg-[#3A0E14] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ShoppingBag className="h-4 w-4 text-[#D98A1C]" />
              {outOfStock
                ? 'Currently Out of Stock'
                : `Add to Basket · ₹${variant.price * quantity}`}
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label="Toggle wishlist"
              className={`rounded-full border p-3.5 transition ${
                wishlisted
                  ? 'border-[#8B1E2B] bg-[#8B1E2B] text-[#FBF7F0]'
                  : 'border-[#3A0E14]/20 bg-white text-[#3A0E14] hover:border-[#8B1E2B]'
              }`}
            >
              <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Ingredients & Shelf Life */}
          <div className="mt-8 rounded-2xl border border-[#3A0E14]/10 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#3A0E14]/10 pb-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3A0E14]">
                <Clock className="h-4 w-4 text-[#D98A1C]" />
                Shelf Life: {product.shelfLife}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3A0E14]">
                <ShieldCheck className="h-4 w-4 text-[#D98A1C]" />
                Zero Artificial Preservatives
              </span>
            </div>

            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#8B1E2B]">
              Key Ingredients
            </p>
            <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
              {product.ingredients.map((ing) => (
                <li
                  key={ing}
                  className="flex items-center gap-2 text-xs text-[#2A1115]/85"
                >
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#D98A1C]" />
                  {ing}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Related products */}
      <section className="mt-20">
        <h2 className="font-display text-3xl font-bold text-[#3A0E14]">
          Pairs Well With
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
