export default function BrandLogo({ variant = 'dark', size = 'md', showTagline = false }) {
  const isLight = variant === 'light';
  const iconSize = size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';
  const titleSize = size === 'sm' ? 'text-xl' : size === 'lg' ? 'text-3xl' : 'text-2xl';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSize} shrink-0`}
        aria-hidden="true"
      >
        <rect
          width="64"
          height="64"
          rx="16"
          fill={isLight ? '#FBF7F0' : '#3A0E14'}
        />
        <circle
          cx="32"
          cy="32"
          r="24"
          stroke="#D98A1C"
          strokeWidth="1.75"
          strokeDasharray="3 2"
        />
        {/* Stylized Sacred Hearth Flame & Thekua Leaf */}
        <path
          d="M32 13C35.2 19.2 41.5 22.4 41.5 30.2C41.5 36.8 37 41.8 32 43.8C27 41.8 22.5 36.8 22.5 30.2C22.5 22.4 28.8 19.2 32 13Z"
          fill="#D98A1C"
        />
        <path
          d="M32 21.5C34 25 36.8 27 36.8 31.2C36.8 34.5 34.6 37 32 38.2C29.4 37 27.2 34.5 27.2 31.2C27.2 27 30 25 32 21.5Z"
          fill={isLight ? '#FBF7F0' : '#3A0E14'}
        />
        <path
          d="M19.5 46.5C23.5 49.3 27.7 50.7 32 50.7C36.3 50.7 40.5 49.3 44.5 46.5"
          stroke={isLight ? '#8B1E2B' : '#FBF7F0'}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-display ${titleSize} font-bold tracking-tight ${
            isLight ? 'text-[#FBF7F0]' : 'text-[#3A0E14]'
          }`}
        >
          Swad <span className="text-[#D98A1C]">&amp;</span> Hearth
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[10px] font-medium uppercase tracking-[0.22em] ${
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
