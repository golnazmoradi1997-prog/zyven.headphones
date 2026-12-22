import { useState } from 'react';
import { Menu, ShoppingBag, UserCircle2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function Header() {
  const { page, navigate, cartCount, setCartOpen, setAuthOpen, user } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const accountLabel = user
    ? user.firstName
      ? user.firstName
      : `···${user.mobile.slice(-4)}`
    : 'Account';

  const handleNav = (nextPage: 'home' | 'shop' | 'support', anchor?: string) => {
    setMobileMenuOpen(false);
    navigate(nextPage, anchor ? { anchor } : undefined);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/12 bg-dark-surface/75 backdrop-blur-2xl">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home', 'hero')}
          className="text-xl font-bold tracking-tight text-dark-on-surface hover:text-dark-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary rounded-sm"
        >
          ZYVEN
        </button>

        {/* Zone 2: Primary Single-Line Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          <button
            type="button"
            onClick={() => handleNav('shop')}
            className={`text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-dark-on-surface ${
              page === 'shop' || page === 'product'
                ? 'text-dark-primary'
                : 'text-dark-on-surface-variant'
            }`}
          >
            Shop
          </button>
          <button
            type="button"
            onClick={() => handleNav('home', 'technology')}
            className="text-sm font-semibold text-dark-on-surface-variant hover:text-dark-on-surface transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Technology
          </button>
          <button
            type="button"
            onClick={() => handleNav('home', 'exploded')}
            className="text-sm font-semibold text-dark-on-surface-variant hover:text-dark-on-surface transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Engineering
          </button>
          <button
            type="button"
            onClick={() => handleNav('support')}
            className={`text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-dark-on-surface ${
              page === 'support' ? 'text-dark-primary' : 'text-dark-on-surface-variant'
            }`}
          >
            Support
          </button>
        </nav>

        {/* Zone 3: Account + Shopping Bag */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setAuthOpen(true)}
            aria-label={user ? `Signed in as ${accountLabel}` : 'Sign in or create account'}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl glass-panel text-dark-on-surface hover:bg-dark-surface-container-highest/70 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
          >
            <UserCircle2 className="w-4 h-4 text-dark-primary shrink-0" aria-hidden="true" />
            <span className="text-sm font-semibold max-w-[120px] truncate">{accountLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={`Open shopping bag (${cartCount} items)`}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl glass-panel text-dark-on-surface hover:bg-dark-surface-container-highest/70 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="text-sm font-semibold hidden sm:inline">Bag</span>
            <span
              role="status"
              className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-dark-primary text-dark-on-primary text-xs font-semibold tabular-nums"
            >
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl glass-panel text-dark-on-surface cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-dark-surface/95 backdrop-blur-2xl px-5 py-4 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => handleNav('shop')}
            className="text-left py-2 text-sm font-semibold text-dark-on-surface hover:text-dark-primary"
          >
            Shop
          </button>
          <button
            type="button"
            onClick={() => handleNav('home', 'technology')}
            className="text-left py-2 text-sm font-semibold text-dark-on-surface hover:text-dark-primary"
          >
            Technology
          </button>
          <button
            type="button"
            onClick={() => handleNav('home', 'exploded')}
            className="text-left py-2 text-sm font-semibold text-dark-on-surface hover:text-dark-primary"
          >
            Engineering
          </button>
          <button
            type="button"
            onClick={() => handleNav('support')}
            className="text-left py-2 text-sm font-semibold text-dark-on-surface hover:text-dark-primary"
          >
            Support
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setAuthOpen(true);
            }}
            className="text-left py-2 text-sm font-semibold text-dark-primary border-t border-white/10 pt-3 flex items-center gap-2"
          >
            <UserCircle2 className="w-4 h-4" />
            <span>{accountLabel}</span>
          </button>
        </div>
      )}
    </header>
  );
}
