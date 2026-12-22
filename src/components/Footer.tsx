import { useState, type FormEvent } from 'react';
import { useStore } from '../context/StoreContext';

export function Footer({ showNewsletter = true }: { showNewsletter?: boolean }) {
  const { navigate } = useStore();
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setFeedback('Please enter a valid email address.');
      return;
    }
    setFeedback('Welcome to ZYVEN. Use code ZYVEN10 at checkout for 10% off.');
    setEmail('');
  };

  return (
    <footer className="relative bg-dark-surface-container-lowest/90 backdrop-blur-2xl border-t border-white/12 pt-16 pb-8 px-5 sm:px-6 lg:px-8 overflow-hidden">
      <div
        className="absolute inset-0 electric-studio-glow opacity-35 pointer-events-none"
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-7xl mx-auto flex flex-col gap-8">
        <div className="rounded-2xl glass-panel p-6 sm:p-8 lg:p-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="text-lg font-bold tracking-tight text-dark-on-surface">
              ZYVEN AUDIO
            </span>
            <p className="text-sm text-dark-on-surface/85 max-w-sm leading-relaxed">
              Precision acoustic instruments engineered for creators and audiophiles.
              {showNewsletter ? ' Subscribe for firmware releases and early-access drops.' : ''}
            </p>
            {showNewsletter && (
              <>
                <form
                  onSubmit={handleSubscribe}
                  className="flex flex-col sm:flex-row gap-2.5 max-w-md pt-1"
                  noValidate
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email for 10% off"
                    aria-label="Email address for newsletter"
                    className="flex-1 px-4 py-3 rounded-xl bg-dark-surface-container-high/80 border border-white/15 text-dark-on-surface placeholder:text-dark-on-surface-variant text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-dark-primary text-dark-on-primary text-sm font-semibold hover:opacity-95 transition-opacity shrink-0 whitespace-nowrap cursor-pointer"
                  >
                    Subscribe
                  </button>
                </form>
                {feedback && <p className="text-xs text-dark-primary">{feedback}</p>}
              </>
            )}
          </div>

          {/* Shop Column */}
          <div className="lg:col-span-2 flex flex-col gap-2.5">
            <span className="text-xs font-semibold text-dark-primary mb-1">Shop</span>
            <button
              type="button"
              onClick={() => navigate('shop')}
              className="text-left text-sm text-dark-on-surface/90 hover:text-dark-primary py-0.5 transition-colors cursor-pointer"
            >
              All Audio
            </button>
            <button
              type="button"
              onClick={() => navigate('product', { productId: 'zyven-one' })}
              className="text-left text-sm text-dark-on-surface/90 hover:text-dark-primary py-0.5 transition-colors cursor-pointer"
            >
              ZYVEN ONE
            </button>
            <button
              type="button"
              onClick={() => navigate('product', { productId: 'zyven-pro' })}
              className="text-left text-sm text-dark-on-surface/90 hover:text-dark-primary py-0.5 transition-colors cursor-pointer"
            >
              ZYVEN PRO
            </button>
            <button
              type="button"
              onClick={() => navigate('checkout')}
              className="text-left text-sm text-dark-on-surface/90 hover:text-dark-primary py-0.5 transition-colors cursor-pointer"
            >
              Checkout
            </button>
          </div>

          {/* Customer Care Column */}
          <div className="lg:col-span-2 flex flex-col gap-2.5">
            <span className="text-xs font-semibold text-dark-primary mb-1">Customer Care</span>
            <button
              type="button"
              onClick={() => navigate('support')}
              className="text-left text-sm text-dark-on-surface/90 hover:text-dark-primary py-0.5 transition-colors cursor-pointer"
            >
              Order Tracking
            </button>
            <button
              type="button"
              onClick={() => navigate('support')}
              className="text-left text-sm text-dark-on-surface/90 hover:text-dark-primary py-0.5 transition-colors cursor-pointer"
            >
              30-Day Returns
            </button>
            <button
              type="button"
              onClick={() => navigate('support')}
              className="text-left text-sm text-dark-on-surface/90 hover:text-dark-primary py-0.5 transition-colors cursor-pointer"
            >
              2-Year Warranty
            </button>
            <a
              href="mailto:support@zyvenaudio.com"
              className="text-sm text-dark-on-surface/90 hover:text-dark-primary py-0.5 transition-colors"
            >
              support@zyvenaudio.com
            </a>
          </div>

          {/* Payments Column */}
          <div className="lg:col-span-3 flex flex-col gap-2.5">
            <span className="text-xs font-semibold text-dark-primary mb-1">Secure Checkout</span>
            <p className="text-sm text-dark-on-surface/85 leading-relaxed">
              256-bit SSL encrypted payments. Free worldwide express courier on all orders.
            </p>
            <p className="text-xs text-dark-on-surface-variant pt-1">
              Visa · Mastercard · Apple Pay · PayPal
            </p>
          </div>
        </div>

        <div className="border-t border-white/12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 px-1">
          <p className="text-xs text-dark-on-surface/75">
            © 2026 ZYVEN AUDIO INC. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => navigate('support')}
              className="text-xs text-dark-on-surface/80 hover:text-dark-primary transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => navigate('support')}
              className="text-xs text-dark-on-surface/80 hover:text-dark-primary transition-colors cursor-pointer"
            >
              Terms of Sale
            </button>
            <button
              type="button"
              onClick={() => navigate('support')}
              className="text-xs text-dark-on-surface/80 hover:text-dark-primary transition-colors cursor-pointer"
            >
              Warranty
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
