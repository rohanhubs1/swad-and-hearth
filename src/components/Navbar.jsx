import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Heart, LogOut, Menu, ShieldCheck, ShoppingBag, User, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useStore } from '../context/StoreContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/our-story', label: 'Our Story' },
  { to: '/ingredients', label: 'Ingredients & Quality' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { totals, wishlist, setIsCartOpen, currentUser, logout, settings } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#D98A1C]/20 bg-[#FBF7F0]/95 backdrop-blur-md">
      {/* Top announcement bar */}
      <div className="bg-[#3A0E14] px-3 py-1 text-center text-[11px] font-medium leading-snug tracking-wide text-[#FBF7F0] sm:px-4 sm:py-1.5 sm:text-xs">
        {settings.announcementText}
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2 sm:px-6 sm:py-3 lg:px-8">
        <Link to="/" className="focus:outline-none" onClick={() => setMobileOpen(false)}>
          <BrandLogo variant="dark" size="md" showTagline />
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#8B1E2B] underline decoration-[#D98A1C] decoration-2 underline-offset-8'
                    : 'text-[#2A1115]/80 hover:text-[#8B1E2B]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          {currentUser ? (
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                to={currentUser.role === 'admin' ? '/admin' : '/account'}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#3A0E14]/15 bg-white/80 px-3.5 py-2 text-xs font-semibold text-[#3A0E14] transition hover:border-[#D98A1C] hover:bg-[#F3EAD8]"
              >
                {currentUser.role === 'admin' ? (
                  <ShieldCheck className="h-3.5 w-3.5 text-[#D98A1C]" />
                ) : (
                  <User className="h-3.5 w-3.5 text-[#8B1E2B]" />
                )}
                <span className="max-w-[110px] truncate">
                  {currentUser.role === 'admin'
                    ? 'Admin'
                    : currentUser.name.split(' ')[0]}
                </span>
              </Link>
              <button
                type="button"
                onClick={logout}
                className="inline-flex items-center justify-center rounded-full border border-[#3A0E14]/15 bg-white/70 p-2 text-[#3A0E14]/75 transition hover:border-[#8B1E2B] hover:text-[#8B1E2B]"
                aria-label="Sign out"
                title="Sign out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="hidden items-center gap-1.5 rounded-full border border-[#3A0E14]/20 bg-white/80 px-3.5 py-2 text-xs font-semibold text-[#3A0E14] transition hover:border-[#8B1E2B] hover:bg-[#F3EAD8] sm:inline-flex"
            >
              <User className="h-3.5 w-3.5 text-[#8B1E2B]" />
              Sign In
            </Link>
          )}

          <Link
            to="/shop?wishlist=true"
            className="relative inline-flex items-center justify-center rounded-full border border-[#3A0E14]/15 bg-white/70 p-2 text-[#3A0E14] transition hover:border-[#8B1E2B]/40 hover:bg-[#F3EAD8] sm:p-2.5"
            aria-label="Wishlist"
            title="Saved items"
          >
            <Heart className="h-4 w-4" />
            {wishlist.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#8B1E2B] px-1 text-[10px] font-bold text-[#FBF7F0]">
                {wishlist.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="relative inline-flex items-center gap-1.5 rounded-full bg-[#3A0E14] px-2.5 py-1.5 text-xs font-medium text-[#FBF7F0] shadow-sm transition hover:bg-[#8B1E2B] sm:gap-2 sm:px-4 sm:py-2 sm:text-sm"
            aria-label="Open Cart"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-[#D98A1C] sm:h-4 sm:w-4" />
            <span className="hidden sm:inline">Cart</span>
            <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D98A1C] px-1 text-[11px] font-bold text-[#3A0E14] sm:h-5 sm:min-w-5 sm:px-1.5 sm:text-xs">
              {totals.itemCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-[#3A0E14]/15 p-1.5 text-[#3A0E14] sm:p-2 lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-[#D98A1C]/20 bg-[#FBF7F0] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-medium ${
                    isActive
                      ? 'bg-[#3A0E14] text-[#FBF7F0]'
                      : 'text-[#2A1115] hover:bg-[#F3EAD8]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            <div className="mt-2 border-t border-[#3A0E14]/10 pt-2">
              {currentUser ? (
                <div className="flex items-center justify-between gap-2">
                  <Link
                    to={currentUser.role === 'admin' ? '/admin' : '/account'}
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 rounded-lg bg-[#3A0E14] px-3 py-2 text-center text-sm font-semibold text-[#FBF7F0]"
                  >
                    {currentUser.role === 'admin' ? 'Admin Dashboard' : 'My Account'}
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      setMobileOpen(false);
                    }}
                    className="rounded-lg border border-[#8B1E2B]/30 px-3 py-2 text-sm font-semibold text-[#8B1E2B]"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg bg-[#8B1E2B] px-3 py-2 text-center text-sm font-semibold text-[#FBF7F0]"
                >
                  Sign In
                </Link>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
