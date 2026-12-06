import { CheckCircle2, Droplets, Flame, Leaf, PackageCheck, Wheat } from 'lucide-react';

const PILLARS = [
  {
    icon: Droplets,
    title: 'Pure A2 Bilona Cow Ghee',
    desc: 'Zero palm oil, vanaspati, or refined vegetable oils. Every batch is slow-fried in aromatic A2 cow ghee.',
  },
  {
    icon: Wheat,
    title: 'Stone-Milled Sharbati Atta',
    desc: 'Coarsely ground whole wheat gives our thekua its signature rustic crumb and nutty warmth.',
  },
  {
    icon: Leaf,
    title: 'Organic Sugarcane Jaggery',
    desc: 'Unbleached Bihar gur melted and strained gently for deep caramel notes without refined white sugar in our Atta Thekua.',
  },
  {
    icon: Flame,
    title: 'Small-Batch Iron Kadhai Craft',
    desc: 'Temperature-monitored frying ensures crisp exteriors and tender centers without greasiness.',
  },
  {
    icon: PackageCheck,
    title: 'Moisture-Locked Dispatch',
    desc: 'Cooled naturally on trays and sealed in food-grade tins so your box arrives crisp.',
  },
  {
    icon: CheckCircle2,
    title: 'Zero Artificial Preservatives',
    desc: 'Clean, pantry-honest ingredients you can read and pronounce.',
  },
];

export default function IngredientsPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-[#3A0E14] py-20 text-[#FBF7F0]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{ backgroundImage: "url('/images/thekua/bg-pages.jpg')" }}
        />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D98A1C]">
            Ingredients &amp; Quality
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
            Honest Pantry Staples, Elevated by Craft
          </h1>
          <p className="mt-4 text-base text-[#FBF7F0]/80 sm:text-lg">
            We believe heritage mithai tastes extraordinary when nothing is hidden or
            substituted.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#3A0E14]/10 bg-white p-6 shadow-xs transition hover:border-[#D98A1C]/50 hover:shadow-md"
              >
                <div className="inline-flex rounded-xl bg-[#3A0E14] p-3 text-[#D98A1C]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 font-display text-2xl font-bold text-[#3A0E14]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#2A1115]/75">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-14 grid items-center gap-8 overflow-hidden rounded-3xl border border-[#3A0E14]/10 bg-[#F3EAD8]/70 p-6 sm:p-10 md:grid-cols-2">
          <img
            src="/images/thekua/order-dispatch.jpg"
            alt="Small-batch packed orders ready for dispatch"
            className="aspect-[4/3] w-full rounded-2xl object-cover shadow-md"
          />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B1E2B]">
              Freshness Guarantee
            </p>
            <h3 className="mt-2 font-display text-3xl font-bold text-[#3A0E14]">
              Packed Within Hours of Cooling
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#2A1115]/80 sm:text-base">
              Every Swad &amp; Hearth tin is batch-stamped and cushioned for transit so
              your thekua and gujiya arrive intact — whether it’s a 250g personal treat
              or a 2kg family celebration box.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
