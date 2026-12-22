import { useEffect, useState, type MouseEvent } from 'react';
import { Check, Minus, Plus } from 'lucide-react';
import {
  DockStandVisual,
  ExplodedSchematicVisual,
  ProductImage,
} from '../components/ProductVisual';
import { useStore } from '../context/StoreContext';
import type { FinishName } from '../types/store';

type OverviewTab = 'specs' | 'box' | 'reviews';

export function ProductDetailPage() {
  const { selectedProduct: product, navigate, addToCart } = useStore();

  const [selectedFinish, setSelectedFinish] = useState<FinishName>(product.finishes[0].name);
  const [selectedEditionIdx, setSelectedEditionIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<OverviewTab>('specs');
  const [addedFlash, setAddedFlash] = useState(false);
  const [tiltTransform, setTiltTransform] = useState('');

  useEffect(() => {
    setSelectedFinish(product.finishes[0].name);
    setSelectedEditionIdx(0);
    setQty(1);
    setActiveGalleryIdx(0);
    setActiveTab('specs');
  }, [product]);

  const edition = product.editions[selectedEditionIdx] ?? product.editions[0];
  const finishObj =
    product.finishes.find((f) => f.name === selectedFinish) ?? product.finishes[0];
  const activeGalleryItem = product.gallery[activeGalleryIdx] ?? product.gallery[0];

  const handleStageMove = (e: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
    setTiltTransform(`perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`);
  };

  const handleAdd = (goCheckout = false) => {
    addToCart(
      {
        productId: product.id,
        name: product.name,
        price: edition.price,
        image: finishObj?.image ?? product.image,
        isCustomDock: product.isCustomDock,
        finish: selectedFinish,
        edition: edition.name,
        qty,
      },
      !goCheckout,
    );
    if (goCheckout) {
      navigate('checkout');
      return;
    }
    setAddedFlash(true);
    window.setTimeout(() => setAddedFlash(false), 1400);
  };

  return (
    <main className="min-h-screen bg-dark-surface">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-6 flex items-center gap-2 text-xs font-medium">
        <button
          type="button"
          onClick={() => navigate('shop')}
          className="text-dark-on-surface-variant hover:text-dark-primary transition-colors cursor-pointer"
        >
          Shop
        </button>
        <span className="text-dark-outline">/</span>
        <span className="text-dark-primary">{product.name}</span>
      </div>

      {/* Product Hero & Configurator */}
      <section className="py-8 sm:py-10 px-5 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Interactive 3D-Tilt Gallery */}
          <div className="lg:col-span-7 flex flex-col gap-4 lg:sticky lg:top-24">
            <div
              onMouseMove={handleStageMove}
              onMouseLeave={() => setTiltTransform('')}
              style={{ transform: tiltTransform }}
              className="relative rounded-2xl glass-panel p-6 sm:p-10 aspect-square flex items-center justify-center overflow-hidden transition-transform duration-200 ease-out"
            >
              {activeGalleryItem?.kind === 'dock' ? (
                <DockStandVisual className="w-full h-full rounded-xl" />
              ) : activeGalleryItem?.kind === 'exploded' ? (
                <ExplodedSchematicVisual className="w-full h-full rounded-xl" />
              ) : (
                <ProductImage
                  src={activeGalleryItem?.image ?? finishObj?.image ?? product.image}
                  alt={product.name}
                  isCustomDock={product.isCustomDock}
                  className="w-full h-full object-contain"
                />
              )}
              <span className="absolute top-4 left-4 text-xs font-medium text-dark-primary">
                {product.tag ? `${product.tag} · ` : ''}In Stock
              </span>
            </div>

            {/* Thumbnail Strip */}
            <div className="grid grid-cols-4 gap-3">
              {product.gallery.map((item, idx) => {
                const isActive = idx === activeGalleryIdx;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setActiveGalleryIdx(idx)}
                    aria-label={`View ${item.label}`}
                    className={`rounded-xl glass-panel p-2 aspect-square overflow-hidden flex items-center justify-center cursor-pointer transition-colors ${
                      isActive ? 'border-2 border-dark-primary' : 'border border-white/10 hover:border-white/30'
                    }`}
                  >
                    {item.kind === 'dock' ? (
                      <DockStandVisual className="w-full h-full rounded-lg" />
                    ) : item.kind === 'exploded' ? (
                      <ExplodedSchematicVisual className="w-full h-full rounded-lg" />
                    ) : (
                      <ProductImage
                        src={item.image ?? product.image}
                        alt={item.label}
                        className="w-full h-full object-cover rounded-lg"
                        cutout={false}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Contiguous Purchase Configurator */}
          <div className="lg:col-span-5 flex flex-col gap-6 rounded-2xl glass-panel p-6 sm:p-8 lg:sticky lg:top-24">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="text-dark-primary font-semibold">
                  SKU {product.sku} · {product.kicker}
                </span>
                <span className="text-dark-tertiary tabular-nums">
                  {product.rating.toFixed(1)} ({product.reviewCount.toLocaleString()} reviews)
                </span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-dark-on-surface">
                {product.name}
              </h1>
              <p className="text-3xl font-semibold text-dark-on-surface tabular-nums">
                ${edition.price}
              </p>
              <p className="text-sm sm:text-base text-dark-on-surface-variant leading-relaxed">
                {product.longDescription}
              </p>
            </div>

            {/* Finish Selector */}
            <div className="flex flex-col gap-3 pt-5 border-t border-white/10">
              <span className="text-xs text-dark-on-surface-variant">
                Finish: <strong className="text-dark-on-surface">{selectedFinish}</strong>
              </span>
              <div className="flex items-center gap-3.5">
                {product.finishes.map((fin) => {
                  const isActive = fin.name === selectedFinish;
                  return (
                    <button
                      key={fin.name}
                      type="button"
                      aria-label={fin.name}
                      onClick={() => {
                        setSelectedFinish(fin.name);
                        if (fin.image) {
                          const matchIdx = product.gallery.findIndex((g) => g.image === fin.image);
                          if (matchIdx >= 0) setActiveGalleryIdx(matchIdx);
                        }
                      }}
                      className={`w-8 h-8 rounded-full cursor-pointer transition-transform ${fin.swatchClass} ${
                        isActive
                          ? 'ring-2 ring-dark-primary ring-offset-2 ring-offset-dark-surface-container-low scale-105'
                          : 'border border-dark-outline hover:scale-105'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            {/* Edition Selector */}
            <div className="flex flex-col gap-2.5">
              <span className="text-xs text-dark-on-surface-variant">Edition</span>
              <div className="flex flex-col gap-2.5">
                {product.editions.map((ed, idx) => {
                  const isActive = idx === selectedEditionIdx;
                  return (
                    <button
                      key={ed.id}
                      type="button"
                      onClick={() => setSelectedEditionIdx(idx)}
                      className={`p-4 rounded-xl border flex items-center justify-between gap-4 text-left cursor-pointer transition-colors ${
                        isActive
                          ? 'bg-dark-surface-container-high border-dark-primary'
                          : 'bg-dark-surface-container border-white/12 hover:border-white/25'
                      }`}
                    >
                      <div className="flex flex-col gap-0.5">
                        <span className="text-sm font-semibold text-dark-on-surface">
                          {ed.name}
                        </span>
                        <span className="text-xs text-dark-on-surface-variant">{ed.subtitle}</span>
                      </div>
                      <span className="text-lg font-semibold text-dark-on-surface tabular-nums shrink-0">
                        ${ed.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Qty + CTAs */}
            <div className="flex flex-col gap-2.5 pt-2">
              <div className="flex items-center gap-2.5">
                <div className="inline-flex items-center rounded-xl glass-panel px-1.5 h-12">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="w-9 h-10 flex items-center justify-center text-dark-on-surface hover:text-dark-primary cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold tabular-nums">{qty}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQty((q) => q + 1)}
                    className="w-9 h-10 flex items-center justify-center text-dark-on-surface hover:text-dark-primary cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => handleAdd(false)}
                  className="flex-1 h-12 px-5 rounded-xl bg-dark-primary text-dark-on-primary text-sm font-semibold hover:opacity-95 transition-opacity inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  {addedFlash ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <span>Add to Bag — ${edition.price * qty}</span>
                  )}
                </button>
              </div>
              <button
                type="button"
                onClick={() => handleAdd(true)}
                className="w-full py-3.5 px-6 rounded-xl glass-panel text-dark-on-surface text-sm font-semibold hover:bg-dark-surface-container-highest/70 transition-colors cursor-pointer"
              >
                Buy Now — Express Checkout
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Specifications, Box, Reviews */}
      <section className="py-16 sm:py-20 px-5 sm:px-6 lg:px-8 bg-dark-surface-container-low border-t border-white/10">
        <div className="max-w-5xl mx-auto flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
            <h2 className="text-2xl sm:text-4xl font-bold text-dark-on-surface">
              Technical Overview
            </h2>
            <div className="flex flex-wrap gap-2" role="tablist">
              {(
                [
                  { id: 'specs', label: 'Specifications' },
                  { id: 'box', label: 'In the Box' },
                  { id: 'reviews', label: 'Reviews' },
                ] as const
              ).map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-dark-primary text-dark-on-primary'
                        : 'glass-panel text-dark-on-surface-variant hover:text-dark-on-surface'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {activeTab === 'specs' && (
            <div className="divide-y divide-white/10">
              {product.specs.map((row) => (
                <div
                  key={row.label}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5"
                >
                  <span className="text-xs font-semibold text-dark-primary">{row.label}</span>
                  <span className="text-base text-dark-on-surface">{row.value}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'box' && (
            <div className="divide-y divide-white/10">
              {product.inBox.map((entry) => (
                <div key={entry.item} className="py-4 flex items-center justify-between gap-4">
                  <span className="text-base text-dark-on-surface">{entry.item}</span>
                  <span className="text-xs font-semibold text-dark-primary tabular-nums font-mono">
                    × {entry.qty}
                  </span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {product.reviews.map((rev) => (
                <article
                  key={rev.title}
                  className="p-6 rounded-2xl glass-panel flex flex-col gap-2.5"
                >
                  <span className="text-xs text-dark-tertiary">
                    {rev.rating}.0 / 5.0 · Verified Buyer
                  </span>
                  <h3 className="text-lg font-semibold text-dark-on-surface">{rev.title}</h3>
                  <p className="text-sm text-dark-on-surface-variant leading-relaxed">{rev.body}</p>
                  <span className="text-xs text-dark-on-surface-variant pt-1">
                    {rev.author} · {rev.role}
                  </span>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
