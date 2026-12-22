import { useState, type FormEvent } from 'react';
import { ArrowLeft, CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import type { OrderRecord } from '../types/store';
import { ProductImage } from './ProductVisual';

type DrawerStep = 1 | 2 | 3;

export function CartDrawer() {
  const {
    isCartOpen,
    setCartOpen,
    cart,
    cartSubtotal,
    promoCode,
    discountAmount,
    applyPromoCode,
    addToCart,
    updateQty,
    removeItem,
    placeOrder,
    navigate,
  } = useStore();

  const [step, setStep] = useState<DrawerStep>(1);
  const [promoInput, setPromoInput] = useState(promoCode);
  const [promoFeedback, setPromoFeedback] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zip, setZip] = useState('');
  const [shippingCost, setShippingCost] = useState(0);
  const [payMethod, setPayMethod] = useState<'card' | 'express'>('card');
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  if (!isCartOpen) return null;

  const grandTotal = Math.max(0, cartSubtotal - discountAmount + shippingCost);

  const closeDrawer = () => {
    setCartOpen(false);
    if (step === 3) {
      window.setTimeout(() => setStep(1), 200);
    }
  };

  const handlePromo = () => {
    const res = applyPromoCode(promoInput);
    setPromoFeedback(res.message);
  };

  const handleSubmitOrder = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !address.trim()) {
      setFormError('Please complete your name, email, and shipping address.');
      return;
    }
    setFormError(null);
    const created = placeOrder({
      customerName: name.trim(),
      email: email.trim(),
      address: address.trim(),
      city: city.trim(),
      country: 'United States',
      postalCode: zip.trim(),
      shippingCost,
    });
    setConfirmedOrder(created);
    setStep(3);
  };

  return (
    <aside
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart and checkout"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        className="fixed inset-0 bg-dark-surface-container-lowest/75 backdrop-blur-sm"
        onClick={closeDrawer}
      />

      <div className="relative z-10 w-full max-w-md bg-dark-surface-container-low border-l border-dark-outline-variant p-6 sm:p-7 flex flex-col justify-between gap-5 h-full overflow-y-auto">
        {/* Header & 3-Step Indicator */}
        <div className="flex flex-col gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              {step === 2 && (
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  aria-label="Back to bag"
                  className="w-9 h-9 rounded-xl bg-dark-surface-container-high border border-white/10 text-dark-on-surface flex items-center justify-center hover:bg-dark-surface-container-highest transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
              )}
              <h3 className="text-xl font-semibold text-dark-on-surface">
                {step === 1 ? 'Your Bag' : step === 2 ? 'Express Checkout' : 'Order Confirmed'}
              </h3>
            </div>
            <button
              type="button"
              onClick={closeDrawer}
              aria-label="Close bag"
              className="w-10 h-10 rounded-xl bg-dark-surface-container-high border border-white/10 text-dark-on-surface flex items-center justify-center hover:bg-dark-surface-container-highest transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2" aria-label="Checkout progress">
            {[
              { n: 1, label: '1. Bag' },
              { n: 2, label: '2. Checkout' },
              { n: 3, label: '3. Confirm' },
            ].map((item) => (
              <div key={item.n} className="flex flex-col gap-1">
                <div
                  className={`h-1 rounded-full transition-colors ${
                    step >= item.n ? 'bg-dark-primary' : 'bg-dark-outline-variant'
                  }`}
                />
                <span
                  className={`text-xs font-medium ${
                    step >= item.n ? 'text-dark-primary' : 'text-dark-on-surface-variant'
                  }`}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Step 1: Bag Items */}
        {step === 1 && (
          <div className="flex-1 flex flex-col justify-between gap-6">
            <div className="flex-1 flex flex-col gap-3 overflow-y-auto pr-1">
              {cart.length === 0 ? (
                <div className="flex flex-col items-start gap-4 p-5 rounded-xl bg-dark-surface-container border border-white/10">
                  <p className="text-sm text-dark-on-surface-variant">
                    Your bag is empty. Select a ZYVEN model to begin.
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      addToCart({
                        productId: PRODUCTS[0].id,
                        name: PRODUCTS[0].name,
                        price: PRODUCTS[0].price,
                        image: PRODUCTS[0].image,
                        finish: 'Graphite',
                        edition: 'Standard Edition',
                        qty: 1,
                      })
                    }
                    className="px-4 py-2.5 rounded-xl bg-dark-surface-container-high border border-white/15 text-sm font-semibold text-dark-on-surface hover:bg-dark-surface-container-highest transition-colors cursor-pointer"
                  >
                    + Add ZYVEN ONE ($349)
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center gap-3.5 p-3.5 rounded-xl bg-dark-surface-container border border-white/10"
                  >
                    <ProductImage
                      src={item.image}
                      alt={item.name}
                      isCustomDock={item.isCustomDock}
                      className="w-16 h-16 rounded-lg object-cover bg-dark-surface-container-lowest shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-sm font-semibold text-dark-on-surface truncate">
                          {item.name}
                        </span>
                        <span className="text-sm font-semibold text-dark-on-surface tabular-nums shrink-0">
                          ${item.price * item.qty}
                        </span>
                      </div>
                      <p className="text-xs text-dark-on-surface-variant truncate mt-0.5">
                        {item.finish}
                        {item.edition ? ` · ${item.edition}` : ''}
                      </p>
                      <div className="flex items-center justify-between mt-2.5">
                        <div className="inline-flex items-center rounded-lg bg-dark-surface-container-high border border-white/10">
                          <button
                            type="button"
                            onClick={() => updateQty(item.key, -1)}
                            aria-label={`Decrease ${item.name} quantity`}
                            className="w-7 h-7 flex items-center justify-center text-dark-on-surface hover:text-dark-primary cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center text-xs font-semibold tabular-nums">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.key, 1)}
                            aria-label={`Increase ${item.name} quantity`}
                            className="w-7 h-7 flex items-center justify-center text-dark-on-surface hover:text-dark-primary cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          aria-label={`Remove ${item.name}`}
                          className="p-1.5 text-dark-on-surface-variant hover:text-dark-error transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="border-t border-white/10 pt-4 flex flex-col gap-3.5">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo code (try ZYVEN10)"
                  aria-label="Promo code"
                  className="flex-1 px-3.5 py-2.5 rounded-xl bg-dark-surface-container border border-white/15 text-dark-on-surface placeholder:text-dark-on-surface-variant text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                />
                <button
                  type="button"
                  onClick={handlePromo}
                  className="px-4 py-2.5 rounded-xl bg-dark-surface-container-high border border-white/15 text-sm font-semibold text-dark-on-surface hover:bg-dark-surface-container-highest transition-colors cursor-pointer"
                >
                  Apply
                </button>
              </div>
              {promoFeedback && <p className="text-xs text-dark-primary">{promoFeedback}</p>}

              <div className="flex flex-col gap-1.5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-dark-on-surface-variant">Express Shipping</span>
                  <span className="text-xs font-semibold text-dark-primary">Free</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex items-center justify-between">
                    <span className="text-dark-on-surface-variant">Studio Discount (10%)</span>
                    <span className="text-dark-tertiary font-semibold tabular-nums">
                      -${discountAmount}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between pt-2 border-t border-white/10">
                  <span className="text-base font-semibold text-dark-on-surface">Subtotal</span>
                  <span className="text-xl font-bold text-dark-on-surface tabular-nums">
                    ${Math.max(0, cartSubtotal - discountAmount)}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  disabled={cart.length === 0}
                  onClick={() => setStep(2)}
                  className="w-full py-3.5 rounded-xl bg-dark-primary text-dark-on-primary text-sm font-semibold hover:opacity-95 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  Proceed to Checkout
                </button>
                {cart.length > 0 && (
                  <button
                    type="button"
                    onClick={() => navigate('checkout')}
                    className="w-full py-2.5 text-xs font-semibold text-dark-on-surface-variant hover:text-dark-primary transition-colors cursor-pointer"
                  >
                    Open Full Checkout Page
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Inline Drawer Checkout */}
        {step === 2 && (
          <form onSubmit={handleSubmitOrder} className="flex-1 flex flex-col justify-between gap-5" noValidate>
            <div className="flex flex-col gap-4 overflow-y-auto pr-1">
              <div className="flex flex-col gap-2.5">
                <span className="text-xs font-semibold text-dark-primary">Shipping Details</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name *"
                  aria-label="Full Name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-dark-surface-container border border-white/15 text-dark-on-surface placeholder:text-dark-on-surface-variant text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address *"
                  aria-label="Email Address"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-dark-surface-container border border-white/15 text-dark-on-surface placeholder:text-dark-on-surface-variant text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                />
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Street Address *"
                  aria-label="Street Address"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-dark-surface-container border border-white/15 text-dark-on-surface placeholder:text-dark-on-surface-variant text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                />
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City"
                    aria-label="City"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-dark-surface-container border border-white/15 text-dark-on-surface placeholder:text-dark-on-surface-variant text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                  />
                  <input
                    type="text"
                    value={zip}
                    onChange={(e) => setZip(e.target.value)}
                    placeholder="Postal Code"
                    aria-label="Postal Code"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-dark-surface-container border border-white/15 text-dark-on-surface placeholder:text-dark-on-surface-variant text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold text-dark-primary">Delivery Method</span>
                <label className="flex items-center justify-between p-3 rounded-xl bg-dark-surface-container border border-white/15 cursor-pointer text-sm">
                  <span className="flex items-center gap-2.5">
                    <input
                      type="radio"
                      name="drawer-ship"
                      checked={shippingCost === 0}
                      onChange={() => setShippingCost(0)}
                      className="accent-dark-primary"
                    />
                    <span className="text-dark-on-surface">Express Air (2-Day)</span>
                  </span>
                  <span className="text-xs font-semibold text-dark-primary">Free</span>
                </label>
                <label className="flex items-center justify-between p-3 rounded-xl bg-dark-surface-container border border-white/15 cursor-pointer text-sm">
                  <span className="flex items-center gap-2.5">
                    <input
                      type="radio"
                      name="drawer-ship"
                      checked={shippingCost === 18}
                      onChange={() => setShippingCost(18)}
                      className="accent-dark-primary"
                    />
                    <span className="text-dark-on-surface">Priority Studio (Next-Day)</span>
                  </span>
                  <span className="text-xs font-semibold text-dark-on-surface tabular-nums">$18</span>
                </label>
              </div>

              <div className="flex flex-col gap-2.5">
                <span className="text-xs font-semibold text-dark-primary">Payment</span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPayMethod('card')}
                    className={`py-2.5 rounded-xl text-sm font-semibold border cursor-pointer transition-colors ${
                      payMethod === 'card'
                        ? 'bg-dark-surface-container-high border-dark-primary text-dark-on-surface'
                        : 'bg-dark-surface-container border-white/10 text-dark-on-surface-variant'
                    }`}
                  >
                    Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setPayMethod('express')}
                    className={`py-2.5 rounded-xl text-sm font-semibold border cursor-pointer transition-colors ${
                      payMethod === 'express'
                        ? 'bg-dark-surface-container-high border-dark-primary text-dark-on-surface'
                        : 'bg-dark-surface-container border-white/10 text-dark-on-surface-variant'
                    }`}
                  >
                    Express Pay
                  </button>
                </div>
                {payMethod === 'card' ? (
                  <div className="flex flex-col gap-2">
                    <input
                      type="text"
                      placeholder="Card Number (•••• 4242)"
                      aria-label="Card Number"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-dark-surface-container border border-white/15 text-dark-on-surface placeholder:text-dark-on-surface-variant text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="MM / YY"
                        aria-label="Expiry Date"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-dark-surface-container border border-white/15 text-dark-on-surface placeholder:text-dark-on-surface-variant text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                      />
                      <input
                        type="text"
                        placeholder="CVC"
                        aria-label="CVC"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-dark-surface-container border border-white/15 text-dark-on-surface placeholder:text-dark-on-surface-variant text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                      />
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-dark-on-surface-variant p-3 rounded-xl bg-dark-surface-container border border-white/10">
                    One-tap encrypted verification will launch on order confirmation.
                  </p>
                )}
              </div>

              {formError && <p className="text-xs text-dark-tertiary">{formError}</p>}
            </div>

            <div className="border-t border-white/10 pt-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-base font-semibold text-dark-on-surface">Total Due</span>
                <span className="text-xl font-bold text-dark-on-surface tabular-nums">
                  ${grandTotal}
                </span>
              </div>
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-dark-primary text-dark-on-primary text-sm font-semibold hover:opacity-95 transition-opacity cursor-pointer"
              >
                Complete Order — ${grandTotal}
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Confirmation */}
        {step === 3 && confirmedOrder && (
          <div className="flex-1 flex flex-col justify-between gap-6">
            <div className="flex-1 flex flex-col items-center justify-center text-center gap-4 py-8">
              <div className="w-16 h-16 rounded-full bg-dark-primary/15 border border-dark-primary flex items-center justify-center text-dark-primary">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <span className="text-xs font-semibold text-dark-primary tracking-wider uppercase font-mono">
                Order #{confirmedOrder.id}
              </span>
              <h4 className="text-2xl font-bold text-dark-on-surface">Sound awaits.</h4>
              <p className="text-sm text-dark-on-surface-variant max-w-xs">
                Confirmed for {confirmedOrder.customerName} (${confirmedOrder.total}). Tracking sent
                to {confirmedOrder.email}.
              </p>
            </div>
            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setStep(1);
                  navigate('support', { orderId: confirmedOrder.id });
                }}
                className="w-full py-3.5 rounded-xl bg-dark-primary text-dark-on-primary text-sm font-semibold cursor-pointer"
              >
                Track Order
              </button>
              <button
                type="button"
                onClick={() => {
                  setStep(1);
                  setCartOpen(false);
                }}
                className="w-full py-3 rounded-xl glass-panel text-dark-on-surface text-sm font-semibold cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
