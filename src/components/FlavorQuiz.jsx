import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { RotateCcw, Sparkles, ShoppingBag } from 'lucide-react';
import { FLAVOR_QUIZ_QUESTIONS } from '../data/products';
import { useStore } from '../context/StoreContext';

export default function FlavorQuiz() {
  const { products, addToCart } = useStore();
  const [step, setStep] = useState(0);
  const [selectedTags, setSelectedTags] = useState([]);

  const isComplete = step >= FLAVOR_QUIZ_QUESTIONS.length;

  const recommendedProduct = useMemo(() => {
    if (!isComplete || products.length === 0) return null;
    const available = products.filter((p) => p.inStock !== false);
    const pool = available.length > 0 ? available : products;
    let best = pool[0];
    let bestScore = -1;

    for (const product of pool) {
      const score = selectedTags.reduce(
        (acc, tag) => ((product.flavorTags || []).includes(tag) ? acc + 1 : acc),
        0
      );
      if (score > bestScore) {
        bestScore = score;
        best = product;
      }
    }
    return best;
  }, [isComplete, selectedTags, products]);

  const handleSelect = (tag) => {
    setSelectedTags((prev) => [...prev, tag]);
    setStep((prev) => prev + 1);
  };

  const handleReset = () => {
    setStep(0);
    setSelectedTags([]);
  };

  return (
    <section className="rounded-2xl border border-[#D98A1C]/35 bg-gradient-to-br from-[#3A0E14] to-[#56151E] p-4 text-[#FBF7F0] shadow-lg sm:rounded-3xl sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#D98A1C]/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#D98A1C]">
          <Sparkles className="h-3.5 w-3.5" />
          Interactive Flavor Quiz
        </div>
        {step > 0 && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FBF7F0]/75 transition hover:text-[#D98A1C]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Retake Quiz
          </button>
        )}
      </div>

      {!isComplete ? (
        <div className="mt-5">
          <div className="flex items-center justify-between text-xs text-[#FBF7F0]/70">
            <span>
              Question {step + 1} of {FLAVOR_QUIZ_QUESTIONS.length}
            </span>
            <div className="flex gap-1.5">
              {FLAVOR_QUIZ_QUESTIONS.map((q, idx) => (
                <span
                  key={q.id}
                  className={`h-1.5 w-8 rounded-full ${
                    idx <= step ? 'bg-[#D98A1C]' : 'bg-[#FBF7F0]/20'
                  }`}
                />
              ))}
            </div>
          </div>

          <h3 className="mt-3 font-display text-xl font-bold sm:text-3xl">
            {FLAVOR_QUIZ_QUESTIONS[step].question}
          </h3>

          <div className="mt-4 grid gap-2.5 sm:mt-5 sm:grid-cols-3 sm:gap-3">
            {FLAVOR_QUIZ_QUESTIONS[step].options.map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => handleSelect(opt.tag)}
                className="rounded-xl border border-[#FBF7F0]/20 bg-[#FBF7F0]/5 p-3 text-left text-xs font-medium text-[#FBF7F0] transition hover:border-[#D98A1C] hover:bg-[#D98A1C]/15 sm:p-4 sm:text-sm"
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      ) : (
        recommendedProduct && (
          <div className="mt-5 grid items-center gap-6 md:grid-cols-[180px_1fr]">
            <img
              src={recommendedProduct.image}
              alt={recommendedProduct.name}
              className="h-44 w-full rounded-2xl object-cover shadow-md md:h-40"
            />
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#D98A1C]">
                Your Ideal Match
              </p>
              <h3 className="mt-1 font-display text-3xl font-bold">
                {recommendedProduct.name}
              </h3>
              <p className="mt-2 text-sm text-[#FBF7F0]/80">
                {recommendedProduct.subtitle}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    addToCart(recommendedProduct, recommendedProduct.variants[0], 1)
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-[#D98A1C] px-5 py-2.5 text-sm font-semibold text-[#3A0E14] transition hover:bg-[#FBF7F0]"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Add {recommendedProduct.variants[0].weight.split(' ')[0]} · ₹
                  {recommendedProduct.variants[0].price}
                </button>
                <Link
                  to={`/product/${recommendedProduct.slug}`}
                  className="rounded-full border border-[#FBF7F0]/35 px-5 py-2.5 text-sm font-semibold text-[#FBF7F0] transition hover:border-[#D98A1C] hover:text-[#D98A1C]"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        )
      )}
    </section>
  );
}
