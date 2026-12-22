import { useState, type FormEvent } from 'react';
import { ArrowLeft, CheckCircle2, Lock } from 'lucide-react';
import { ProductImage } from '../components/ProductVisual';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import type { OrderRecord } from '../types/store';

export function CheckoutPage() {
  const {
    cart,
    cartSubtotal,
    promoCode,
    discountAmount,
    applyPromoCode,
    placeOrder,
    navigate,
    user,
  } = useStore();

  const [name, setName] = useState(
    user?.firstName ? `${user.firstName}${user.lastName ? ` ${user.lastName}` : ''}` : '',
  );
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState(user?.city ?? '');
  const [country, setCountry] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [shippingCost, setShippingCost] = useState(0);
  const [payMethod, setPayMethod] = useState<'card' | 'apple' | 'paypal'>('card');

  const [promoInput, setPromoInput] = useState(promoCode);
  const [promoMessage, setPromoMessage] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const summaryItems =
    cart.length > 0
      ? cart
      : [
          {
            key: 'preview-zyven-one',
            productId: PRODUCTS[0].id,
            name: PRODUCTS[0].name,
            price: PRODUCTS[0].price,
            image: PRODUCTS[0].image,
            isCustomDock: false,
            finish: 'Graphite' as const,
            edition: 'Standard Edition',
            qty: 1,
          },
        ];

  const effectiveSubtotal =
    cart.length > 0 ? cartSubtotal : PRODUCTS[0].price;
  const effectiveDiscount =
    cart.length > 0 ? discountAmount : promoCode === 'ZYVEN10' ? Math.round(PRODUCTS[0].price * 0.1) : 0;
  const grandTotal = Math.max(0, effectiveSubtotal - effectiveDiscount + shippingCost);

  const handleApplyPromo = () => {
    const res = applyPromoCode(promoInput);
    setPromoMessage(res.message);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !address.trim()) {
      setFormError('Please fill in your name, email, and street address to complete your order.');
      return;
    }
    setFormError(null);
    const created = placeOrder({
      customerName: name.trim(),
      email: email.trim(),
      address: address.trim(),
      city: city.trim(),
      country: country.trim() || 'United States',
      postalCode: postalCode.trim(),
      shippingCost,
    });
    setConfirmedOrder(created);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-dark-surface text-dark-on-surface flex flex-col">
      {/* Contextual Checkout Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-dark-surface/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('shop')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-dark-on-surface-variant hover:text-dark-on-surface transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Shop</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('home')}
            className="text-lg font-bold tracking-tight text-dark-on-surface whitespace-nowrap shrink-0 cursor-pointer"
          >
            ZYVEN
          </button>

          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-dark-primary whitespace-nowrap shrink-0">
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">256-Bit SSL Checkout</span>
            <span className="sm:hidden">SSL</span>
          </div>
        </div>
      </header>

      <main className="flex-1 py-10 sm:py-14 px-5 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          {/* Stepper */}
          <div className="grid grid-cols-3 gap-4 max-w-xl">
            <div className="flex flex-col gap-1.5">
              <div className="h-1.5 rounded-full bg-dark-primary" />
              <span className="text-xs font-semibold text-dark-primary">1. Shipping</span>
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="h-1.5 rounded-full bg-dark-primary" />
              <span className="text-xs font-semibold text-dark-primary">2. Payment</span>
            </div>
            <div className="flex flex-col gap-1.5">
              <div
                className={`h-1.5 rounded-full transition-colors ${
                  confirmedOrder ? 'bg-dark-primary' : 'bg-dark-outline-variant'
                }`}
              />
              <span
                className={`text-xs font-semibold transition-colors ${
                  confirmedOrder ? 'text-dark-primary' : 'text-dark-on-surface-variant'
                }`}
              >
                3. Confirmation
              </span>
            </div>
          </div>

          {!confirmedOrder ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Form */}
              <form
                onSubmit={handleSubmit}
                className="lg:col-span-7 flex flex-col gap-6"
                noValidate
              >
                {/* Contact & Shipping */}
                <div className="rounded-2xl glass-panel p-6 sm:p-8 flex flex-col gap-4">
                  <h1 className="text-2xl font-semibold text-dark-on-surface">
                    Contact &amp; Shipping Address
                  </h1>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full Name"
                      aria-label="Full Name"
                      className="px-4 py-3 rounded-xl bg-dark-surface-container border border-white/15 text-dark-on-surface placeholder:text-dark-on-surface-variant text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                    />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email Address"
                      aria-label="Email Address"
                      className="px-4 py-3 rounded-xl bg-dark-surface-container border border-white/15 text-dark-on-surface placeholder:text-dark-on-surface-variant text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                    />
                  </div>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Street Address & Apartment"
                    aria-label="Street Address"
                    className="px-4 py-3 rounded-xl bg-dark-surface-container border border-white/15 text-dark-on-surface placeholder:text-dark-on-surface-variant text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="City"
                      aria-label="City"
                      className="px-4 py-3 rounded-xl bg-dark-surface-container border border-white/15 text-dark-on-surface placeholder:text-dark-on-surface-variant text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                    />
                    <input
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      placeholder="Country"
                      aria-label="Country"
                      className="px-4 py-3 rounded-xl bg-dark-surface-container border border-white/15 text-dark-on-surface placeholder:text-dark-on-surface-variant text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                    />
                    <input
                      type="text"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="Postal Code"
                      aria-label="Postal Code"
                      className="px-4 py-3 rounded-xl bg-dark-surface-container border border-white/15 text-dark-on-surface placeholder:text-dark-on-surface-variant text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                    />
                  </div>
                </div>

                {/* Delivery Method */}
                <div className="rounded-2xl glass-panel p-6 sm:p-8 flex flex-col gap-4">
                  <h2 className="text-2xl font-semibold text-dark-on-surface">Delivery Method</h2>
                  <label
                    className={`flex items-center justify-between p-4 rounded-xl bg-dark-surface-container border cursor-pointer transition-colors ${
                      shippingCost === 0 ? 'border-dark-primary/80' : 'border-white/12'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="ship"
                        checked={shippingCost === 0}
                        onChange={() => setShippingCost(0)}
                        className="accent-dark-primary"
                      />
                      <span className="text-sm text-dark-on-surface">
                        Express Air Courier (2-Day Worldwide)
                      </span>
                    </span>
                    <span className="text-xs font-semibold text-dark-primary">Free</span>
                  </label>

                  <label
                    className={`flex items-center justify-between p-4 rounded-xl bg-dark-surface-container border cursor-pointer transition-colors ${
                      shippingCost === 18 ? 'border-dark-primary/80' : 'border-white/12'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="ship"
                        checked={shippingCost === 18}
                        onChange={() => setShippingCost(18)}
                        className="accent-dark-primary"
                      />
                      <span className="text-sm text-dark-on-surface">
                        Priority Studio Dispatch (Next-Day)
                      </span>
                    </span>
                    <span className="text-xs font-semibold text-dark-on-surface tabular-nums">
                      $18
                    </span>
                  </label>
                </div>

                {/* Payment Method */}
                <div className="rounded-2xl glass-panel p-6 sm:p-8 flex flex-col gap-4">
                  <h2 className="text-2xl font-semibold text-dark-on-surface">Payment Method</h2>
                  <div className="grid grid-cols-3 gap-2.5">
                    {(
                      [
                        { id: 'card', label: 'Card' },
                        { id: 'apple', label: 'Apple Pay' },
                        { id: 'paypal', label: 'PayPal' },
                      ] as const
                    ).map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setPayMethod(m.id)}
                        className={`py-3 px-4 rounded-xl border text-sm font-semibold cursor-pointer transition-colors ${
                          payMethod === m.id
                            ? 'bg-dark-surface-container-high border-dark-primary text-dark-on-surface'
                            : 'bg-dark-surface-container border-white/12 text-dark-on-surface-variant'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>

                  {payMethod === 'card' ? (
                    <div className="flex flex-col gap-3">
                      <input
                        type="text"
                        placeholder="Card Number (•••• •••• •••• 4242)"
                        aria-label="Card Number"
                        className="px-4 py-3 rounded-xl bg-dark-surface-container border border-white/15 text-dark-on-surface placeholder:text-dark-on-surface-variant text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder="MM / YY"
                          aria-label="Expiration"
                          className="px-4 py-3 rounded-xl bg-dark-surface-container border border-white/15 text-dark-on-surface placeholder:text-dark-on-surface-variant text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                        />
                        <input
                          type="text"
                          placeholder="CVC"
                          aria-label="Security Code"
                          className="px-4 py-3 rounded-xl bg-dark-surface-container border border-white/15 text-dark-on-surface placeholder:text-dark-on-surface-variant text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                        />
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-dark-on-surface-variant p-4 rounded-xl bg-dark-surface-container border border-white/10">
                      {payMethod === 'apple'
                        ? 'Apple Pay encrypted confirmation opens when you place your order.'
                        : 'PayPal checkout verification launches securely on confirmation.'}
                    </p>
                  )}

                  {formError && <p className="text-xs text-dark-tertiary">{formError}</p>}

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-dark-primary text-dark-on-primary text-sm font-semibold hover:opacity-95 transition-opacity cursor-pointer"
                  >
                    Complete Order — ${grandTotal}
                  </button>
                </div>
              </form>

              {/* Right: Order Summary */}
              <aside className="lg:col-span-5 rounded-2xl glass-panel p-6 sm:p-8 flex flex-col gap-5 lg:sticky lg:top-24">
                <h2 className="text-2xl font-semibold text-dark-on-surface">Order Summary</h2>

                <div className="flex flex-col gap-3">
                  {summaryItems.map((item) => (
                    <div
                      key={item.key}
                      className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-dark-surface-container border border-white/10"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <ProductImage
                          src={item.image}
                          alt={item.name}
                          isCustomDock={item.isCustomDock}
                          className="w-16 h-16 rounded-lg object-contain bg-dark-surface-container-lowest shrink-0"
                        />
                        <div className="flex flex-col min-w-0">
                          <span className="text-base font-semibold text-dark-on-surface truncate">
                            {item.name}
                          </span>
                          <span className="text-xs text-dark-on-surface-variant">
                            {item.finish} · Qty {item.qty}
                          </span>
                        </div>
                      </div>
                      <span className="text-base font-semibold text-dark-on-surface tabular-nums shrink-0">
                        ${item.price * item.qty}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Promo code (try ZYVEN10)"
                    aria-label="Promo code"
                    className="flex-1 px-4 py-2.5 rounded-xl bg-dark-surface-container border border-white/15 text-dark-on-surface placeholder:text-dark-on-surface-variant text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="px-5 py-2.5 rounded-xl glass-panel text-sm font-semibold text-dark-on-surface hover:bg-dark-surface-container-highest/70 transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoMessage && <p className="text-xs text-dark-primary">{promoMessage}</p>}

                <div className="flex flex-col gap-2.5 border-t border-white/10 pt-4 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-dark-on-surface-variant">Subtotal</span>
                    <span className="text-dark-on-surface tabular-nums">${effectiveSubtotal}</span>
                  </div>
                  {effectiveDiscount > 0 && (
                    <div className="flex items-center justify-between">
                      <span className="text-dark-on-surface-variant">Studio Discount (10%)</span>
                      <span className="text-dark-tertiary tabular-nums">
                        -${effectiveDiscount}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="text-dark-on-surface-variant">Shipping</span>
                    <span
                      className={`tabular-nums font-semibold ${
                        shippingCost === 0 ? 'text-dark-primary' : 'text-dark-on-surface'
                      }`}
                    >
                      {shippingCost === 0 ? 'Free' : `$${shippingCost}`}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-white/10">
                    <span className="text-lg font-semibold text-dark-on-surface">Total Due</span>
                    <span className="text-3xl font-bold text-dark-on-surface tabular-nums">
                      ${grandTotal}
                    </span>
                  </div>
                </div>
              </aside>
            </div>
          ) : (
            <section className="max-w-2xl mx-auto w-full rounded-2xl glass-panel p-8 sm:p-12 flex flex-col items-center text-center gap-5">
              <div className="w-16 h-16 rounded-full bg-dark-primary/15 border border-dark-primary flex items-center justify-center text-dark-primary">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <span className="text-xs font-semibold text-dark-primary font-mono tracking-wider uppercase">
                Order #{confirmedOrder.id}
              </span>
              <h1 className="text-4xl sm:text-5xl font-bold text-dark-on-surface">Sound awaits.</h1>
              <p className="text-base text-dark-on-surface-variant max-w-md leading-relaxed">
                Confirmed for {confirmedOrder.customerName} (${confirmedOrder.total}). Tracking
                sent to {confirmedOrder.email}.
              </p>
              <div className="w-full max-w-sm rounded-xl bg-dark-surface-container border border-white/10 p-4 text-left text-xs text-dark-on-surface-variant flex flex-col gap-1.5">
                <div className="flex justify-between">
                  <span>Dispatch Address</span>
                  <span className="text-dark-on-surface text-right">{confirmedOrder.address}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Delivery</span>
                  <span className="text-dark-primary font-medium">{confirmedOrder.eta}</span>
                </div>
                <div className="flex justify-between">
                  <span>Status</span>
                  <span className="text-dark-on-surface">{confirmedOrder.status}</span>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('support', { orderId: confirmedOrder.id })}
                  className="px-7 py-3.5 rounded-xl bg-dark-primary text-dark-on-primary text-sm font-semibold cursor-pointer"
                >
                  Track Order
                </button>
                <button
                  type="button"
                  onClick={() => navigate('shop')}
                  className="px-7 py-3.5 rounded-xl glass-panel text-dark-on-surface text-sm font-semibold cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
