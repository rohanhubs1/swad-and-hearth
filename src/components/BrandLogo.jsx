export default function BrandLogo({ variant = 'dark', size = 'md', showTagline = false }) {
  const isLight = variant === 'light';
  const iconSize =
    size === 'sm'
      ? 'h-8 w-8 sm:h-9 sm:w-9'
      : size === 'lg'
        ? 'h-12 w-12 sm:h-14 sm:w-14'
        : 'h-8 w-8 sm:h-11 sm:w-11';
  const titleSize =
    size === 'sm'
      ? 'text-lg sm:text-xl'
      : size === 'lg'
        ? 'text-2xl sm:text-3xl'
        : 'text-lg sm:text-2xl';

  return (
    <div className="inline-flex items-center gap-2 sm:gap-3 select-none">
      <div
        className={`${iconSize} shrink-0 overflow-hidden rounded-full border ${
          isLight ? 'border-[#D98A1C]/60 bg-[#FBF7F0]' : 'border-[#3A0E14]/15 bg-[#FBF7F0]'
        } shadow-xs`}
      >
        <img
          src="/images/swad-hearth-emblem.png"
          alt="Swad & Hearth emblem"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`font-display ${titleSize} whitespace-nowrap font-bold tracking-tight ${
            isLight ? 'text-[#FBF7F0]' : 'text-[#3A0E14]'
          }`}
        >
          Swad <span className="text-[#D98A1C]">&amp;</span> Hearth
        </span>
        {showTagline && (
          <span
            className={`mt-1 hidden text-[10px] font-medium uppercase tracking-[0.22em] sm:block ${
              isLight ? 'text-[#FBF7F0]/75' : 'text-[#8B1E2B]/80'
            }`}
          >
            Artisan Thekua &amp; Gujiya
          </span>
        )}
      </div>
    </div>
  );
}
