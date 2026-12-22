import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { AssemblyCanvas } from '../components/AssemblyCanvas';
import { HeroCanvas } from '../components/HeroCanvas';
import { ProductImage } from '../components/ProductVisual';
import { useStore } from '../context/StoreContext';
import { IMAGES, PRODUCTS } from '../data/products';
import type { FinishName } from '../types/store';

export function HomePage() {
  const { navigate, addToCart, openQuickView } = useStore();

  const revealRef = useRef<HTMLElement | null>(null);
  const lifestyleRef = useRef<HTMLElement | null>(null);

  const [revealAngle, setRevealAngle] = useState(0);
  const [lifestyleOffset, setLifestyleOffset] = useState(0);

  const featuredProducts = PRODUCTS.slice(0, 3);
  const [selectedFinishes, setSelectedFinishes] = useState<Record<string, FinishName>>({
    'zyven-one': 'Graphite',
    'zyven-pro': 'Titanium',
    'zyven-air': 'Silver',
  });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const handleScroll = () => {
      if (revealRef.current) {
        const rect = revealRef.current.getBoundingClientRect();
        const vh = window.innerHeight;
        const progress = Math.max(0, Math.min(1, (vh - rect.top) / (vh + rect.height)));
        setRevealAngle(Math.round(progress * 360));
      }
      if (lifestyleRef.current) {
        const rect = lifestyleRef.current.getBoundingClientRect();
        const vh = window.innerHeight;
        const progress = (vh - rect.top) / (vh + rect.height);
        setLifestyleOffset((progress - 0.5) * -44);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const waveDelays = [0, 150, 300, 450, 600, 750, 900];
  const waveHeights = ['h-16', 'h-24', 'h-12', 'h-20', 'h-24', 'h-14', 'h-20'];

  return (
    <main>
      {/* 1. HERO SECTION */}
      <section
        id="hero"
        className="relative min-h-[calc(100vh-72px)] flex flex-col justify-between overflow-hidden bg-dark-surface px-5 sm:px-6 lg:px-8 pt-10 pb-12"
      >
        <HeroCanvas />
        <div className="absolute inset-0 electric-studio-glow pointer-events-none" aria-hidden="true" />

        <div className="relative z-10 max-w-7xl mx-auto w-full flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center py-6">
          <div className="lg:col-span-5 flex flex-col gap-6 text-center lg:text-left items-center lg:items-start">
            <span className="text-xs font-semibold text-dark-primary tracking-wide">
              Official Launch · Flagship Wireless Series
            </span>

            <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-bold tracking-tight leading-[1.04] text-dark-on-surface text-balance">
              Hear beyond limits.
            </h1>

            <p className="text-base sm:text-lg text-dark-on-surface-variant max-w-md leading-relaxed">
              Studio-grade acoustic isolation meets 50-hour wireless freedom. Ships worldwide with a
              30-day risk-free trial.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('home', { anchor: 'collection' })}
                className="px-7 py-3.5 rounded-xl bg-dark-primary text-dark-on-primary text-sm font-semibold transition-transform hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap cursor-pointer"
              >
                Shop Collection
              </button>
              <button
                type="button"
                onClick={() => navigate('home', { anchor: 'exploded' })}
                className="px-7 py-3.5 rounded-xl glass-panel text-dark-on-surface text-sm font-semibold hover:bg-dark-surface-container-highest/70 transition-colors whitespace-nowrap cursor-pointer"
              >
                Explore Engineering
              </button>
            </div>
          </div>

          {/* Centerpiece Floating Headphone */}
          <div className="lg:col-span-7 relative flex items-center justify-center">
            <div className="relative w-full max-w-[520px] aspect-square flex items-center justify-center">
              <img
                src={IMAGES.zyvenOne}
                alt="ZYVEN ONE flagship wireless headphones in metallic silver and obsidian black with electric blue ring accent"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain hero-float hero-headphone-cutout select-none"
              />

              {/* Floating Price Callout */}
              <div className="absolute bottom-4 right-2 sm:bottom-10 sm:right-4 px-5 py-3 rounded-xl glass-panel flex items-center gap-5">
                <div className="flex flex-col text-left">
                  <span className="text-xs font-semibold text-dark-primary">ZYVEN ONE</span>
                  <span className="text-xs text-dark-on-surface-variant">
                    In Stock · Free 48h Express
                  </span>
                </div>
                <span className="text-2xl font-bold text-dark-on-surface tabular-nums">$349</span>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full flex items-center justify-between border-t border-white/10 pt-5">
          <span className="text-xs text-dark-on-surface-variant">
            2-Year Warranty · 30-Day Studio Trial
          </span>
          <button
            type="button"
            onClick={() => navigate('home', { anchor: 'reveal' })}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-dark-on-surface-variant hover:text-dark-primary transition-colors cursor-pointer"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* 2. 360° SCROLL-DRIVEN PRODUCT REVEAL */}
      <section
        id="reveal"
        ref={revealRef}
        className="py-20 sm:py-24 px-5 sm:px-6 lg:px-8 bg-dark-surface-container-low border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex items-center justify-center">
            <div
              className="relative w-full max-w-lg aspect-square rounded-2xl glass-panel p-8 flex items-center justify-center overflow-hidden"
              style={{ perspective: '1200px' }}
            >
              <img
                src={IMAGES.zyvenOne}
                alt="ZYVEN ONE 360-degree acoustic inspection"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain hero-headphone-cutout select-none transition-transform duration-150 ease-out"
                style={{ transform: `rotateY(${revealAngle}deg)` }}
              />
              <span className="absolute top-4 right-4 px-3 py-1 rounded-lg bg-dark-surface-container/80 border border-white/10 text-xs font-semibold text-dark-primary tabular-nums font-mono">
                {String(revealAngle).padStart(3, '0')}°
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold text-dark-primary">360° Acoustic Reveal</span>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-dark-on-surface text-balance">
                Every angle built for pure sound.
              </h2>
            </div>

            <div className="flex flex-col gap-3.5">
              {[
                {
                  title: 'Adaptive Noise Cancellation',
                  desc: 'Real-time environmental sampling silences up to 48dB of ambient noise.',
                },
                {
                  title: 'Precision Audio Drivers',
                  desc: 'Custom 40mm titanium-coated transducers deliver studio-grade clarity.',
                },
                {
                  title: 'Memory Foam Comfort',
                  desc: 'Acoustic-sealed lambskin cushions contour effortlessly without pressure.',
                },
                {
                  title: '50-Hour Battery Life',
                  desc: 'Multi-day endurance with USB-C rapid charge for 6 hours in 10 minutes.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="p-5 rounded-xl glass-panel flex flex-col gap-1"
                >
                  <h3 className="text-lg font-semibold text-dark-on-surface">{item.title}</h3>
                  <p className="text-sm text-dark-on-surface-variant leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. TECHNOLOGY ENGINEERING SECTION */}
      <section
        id="technology"
        className="py-20 sm:py-24 px-5 sm:px-6 lg:px-8 bg-dark-surface border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="text-xs font-semibold text-dark-primary">Acoustic Engineering</span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-dark-on-surface text-balance">
              Every detail, perfected.
            </h2>
          </div>

          {/* Block 1: ANC + Live Wave Visualizer */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl glass-panel p-6 sm:p-10">
            <div className="lg:col-span-6 flex flex-col gap-3">
              <span className="text-xs font-semibold text-dark-primary">01. Silence Engine</span>
              <h3 className="text-2xl sm:text-3xl font-bold text-dark-on-surface">
                Active Noise Cancellation
              </h3>
              <p className="text-base text-dark-on-surface-variant leading-relaxed">
                Eight beamforming microphones analyze external frequencies 48,000 times per second
                to generate pure phase-inverted quiet.
              </p>
            </div>
            <div className="lg:col-span-6 rounded-xl bg-dark-surface-container-lowest/80 border border-white/10 p-8 flex flex-col items-center justify-center gap-6">
              <div className="flex items-center gap-2.5 h-24" aria-hidden="true">
                {waveHeights.map((hClass, idx) => (
                  <span
                    key={idx}
                    className={`wave-bar w-2 ${hClass} rounded-full ${
                      idx === 2 || idx === 5 ? 'bg-dark-tertiary' : 'bg-dark-primary'
                    }`}
                    style={{ animationDelay: `${waveDelays[idx]}ms` }}
                  />
                ))}
              </div>
              <span className="text-xs font-medium text-dark-primary tabular-nums font-mono">
                -48 dB phase cancellation
              </span>
            </div>
          </div>

          {/* Block 2: Spatial Audio */}
          <div className="rounded-2xl glass-panel p-6 sm:p-10 flex flex-col items-center text-center gap-5">
            <span className="text-xs font-semibold text-dark-primary">02. 360° Soundstage</span>
            <h3 className="text-2xl sm:text-3xl font-bold text-dark-on-surface">
              Immersive Spatial Audio
            </h3>
            <p className="text-base text-dark-on-surface-variant max-w-2xl leading-relaxed">
              Dynamic 9-axis head tracking locks every vocal and instrument in 3D space, turning
              every track into a private amphitheater.
            </p>
            <div className="grid grid-cols-3 gap-4 w-full max-w-xl pt-2">
              {[
                { val: '360°', label: 'Head Tracking' },
                { val: '24-bit', label: 'Lossless DAC' },
                { val: '40kHz', label: 'Hi-Res Range' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 sm:p-5 rounded-xl bg-dark-surface-container-low/75 border border-white/10"
                >
                  <p className="text-xl sm:text-2xl font-bold text-dark-primary tabular-nums">
                    {stat.val}
                  </p>
                  <span className="text-xs text-dark-on-surface-variant">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Block 3: Battery Endurance */}
          <div className="rounded-2xl glass-panel p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="flex flex-col gap-2 max-w-xl">
              <span className="text-xs font-semibold text-dark-tertiary">
                03. Uninterrupted Power
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-dark-on-surface">
                50 Hours of Freedom
              </h3>
              <p className="text-sm sm:text-base text-dark-on-surface-variant leading-relaxed">
                Outlast long-haul flights with ANC on. Need a boost? Ten minutes on USB-C delivers
                six full hours of listening.
              </p>
            </div>
            <div className="w-full lg:w-80 flex flex-col gap-2.5">
              <div className="flex items-baseline justify-between">
                <span className="text-4xl sm:text-5xl font-bold text-dark-on-surface tabular-nums">
                  50H
                </span>
                <span className="text-xs font-semibold text-dark-tertiary">10 min = 6 hrs</span>
              </div>
              <div className="w-full h-3 rounded-full bg-dark-surface-container-highest overflow-hidden">
                <div className="h-full w-11/12 rounded-full bg-dark-primary" />
              </div>
            </div>
          </div>

          {/* Block 4: All-Day Comfort */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl glass-panel p-6 sm:p-10">
            <div className="lg:col-span-5">
              <img
                src={IMAGES.zyvenAir}
                alt="ZYVEN ergonomic acoustic cushion and anodized headband detail"
                referrerPolicy="no-referrer"
                className="w-full aspect-square object-contain rounded-xl hero-headphone-cutout"
              />
            </div>
            <div className="lg:col-span-7 flex flex-col gap-3">
              <span className="text-xs font-semibold text-dark-primary">
                04. Weightless Ergonomics
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-dark-on-surface">
                All-Day Comfort
              </h3>
              <p className="text-base text-dark-on-surface-variant leading-relaxed max-w-xl">
                At just 285 grams, perforated memory foam ear cushions and a balanced titanium
                headband disappear during marathon studio sessions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE 3D ASSEMBLY VIEW */}
      <section
        id="exploded"
        className="py-20 sm:py-24 px-5 sm:px-6 lg:px-8 bg-dark-surface-container-lowest border-t border-white/10"
      >
        <AssemblyCanvas />
      </section>

      {/* 5. PRODUCT COLLECTION SHOWCASE */}
      <section
        id="collection"
        className="py-20 sm:py-24 px-5 sm:px-6 lg:px-8 bg-dark-surface border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold text-dark-primary">Launch Lineup</span>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-dark-on-surface text-balance">
                Choose your frequency.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('shop')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-dark-primary hover:underline underline-offset-4 self-start md:self-auto cursor-pointer whitespace-nowrap"
            >
              <span>View Full Catalog (6)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {featuredProducts.map((product) => {
              const activeFinish =
                selectedFinishes[product.id] ?? product.finishes[0].name;
              const finishObj =
                product.finishes.find((f) => f.name === activeFinish) ??
                product.finishes[0];
              const displayImg = finishObj?.image ?? product.image;

              return (
                <article
                  key={product.id}
                  onClick={() => openQuickView(product, activeFinish)}
                  className="group cursor-pointer rounded-2xl glass-panel p-6 flex flex-col justify-between gap-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-dark-primary/50 hover:shadow-[0_20px_50px_rgba(96,165,250,0.14)]"
                >
                  <div className="flex flex-col gap-4">
                    <div className="relative rounded-xl bg-dark-surface-container-lowest/80 overflow-hidden aspect-square flex items-center justify-center">
                      <ProductImage
                        src={displayImg}
                        alt={product.name}
                        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-dark-surface-container/85 border border-white/10 text-xs font-medium text-dark-on-surface opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                        <span>Quick View</span>
                        <ArrowRight className="w-3.5 h-3.5 text-dark-primary" />
                      </span>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <span className="text-xs text-dark-on-surface-variant">
                        {product.kicker} · SKU {product.sku}
                      </span>
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="text-2xl font-bold text-dark-on-surface group-hover:text-dark-primary transition-colors">
                          {product.name}
                        </h3>
                        <span className="text-xl font-semibold text-dark-on-surface tabular-nums">
                          ${product.price}
                        </span>
                      </div>
                      <span className="text-xs text-dark-tertiary tabular-nums">
                        {product.rating.toFixed(1)} rating ({product.reviewCount.toLocaleString()}{' '}
                        reviews)
                      </span>
                      <p className="text-sm text-dark-on-surface-variant leading-relaxed mt-1">
                        {product.description}
                      </p>
                    </div>
                  </div>

                  {/* Finish Selector */}
                  <div
                    className="flex items-center justify-between pt-4 border-t border-white/10"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span className="text-xs text-dark-on-surface-variant">
                      Finish: <strong className="text-dark-on-surface">{activeFinish}</strong>
                    </span>
                    <div className="flex items-center gap-2">
                      {product.finishes.map((fin) => {
                        const isSelected = fin.name === activeFinish;
                        return (
                          <button
                            key={fin.name}
                            type="button"
                            aria-label={`Select ${fin.name}`}
                            onClick={() =>
                              setSelectedFinishes((prev) => ({
                                ...prev,
                                [product.id]: fin.name,
                              }))
                            }
                            className={`w-5 h-5 rounded-full cursor-pointer transition-transform ${fin.swatchClass} ${
                              isSelected
                                ? 'ring-2 ring-dark-primary ring-offset-2 ring-offset-dark-surface-container-low scale-105'
                                : 'border border-dark-outline hover:scale-110'
                            }`}
                          />
                        );
                      })}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. LIFESTYLE EDITORIAL SECTION */}
      <section
        id="lifestyle"
        ref={lifestyleRef}
        className="py-20 sm:py-24 px-5 sm:px-6 lg:px-8 bg-dark-surface-container-low border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-2xl overflow-hidden border border-white/10">
            <img
              src={IMAGES.lifestyle}
              alt="Music producer wearing ZYVEN headphones inside a dark architectural studio at twilight"
              referrerPolicy="no-referrer"
              className="w-full aspect-video object-cover scale-105 transition-transform duration-150 ease-out"
              style={{ transform: `translate3d(0, ${lifestyleOffset}px, 0) scale(1.06)` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-surface-container-lowest via-dark-surface-container-lowest/40 to-transparent" />
            <div className="relative md:absolute md:bottom-0 md:left-0 md:right-0 p-6 sm:p-10 flex flex-col md:flex-row md:items-end justify-between gap-6 bg-dark-surface-container-lowest md:bg-transparent">
              <div className="flex flex-col gap-2 max-w-xl">
                <span className="text-xs font-semibold text-dark-primary">Sonic Identity</span>
                <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-dark-on-surface text-balance">
                  Find your own frequency.
                </h2>
              </div>
              <p className="text-sm sm:text-base text-dark-on-surface-variant max-w-sm leading-relaxed">
                Built for creators, travelers, and deep listeners who demand silence on command.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FINAL PURCHASE CTA */}
      <section
        id="purchase"
        className="relative py-20 sm:py-24 px-5 sm:px-6 lg:px-8 bg-dark-surface border-t border-white/10 overflow-hidden"
      >
        <div className="absolute inset-0 electric-studio-glow pointer-events-none" aria-hidden="true" />
        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center gap-8">
          <div className="w-full max-w-sm sm:max-w-md aspect-square flex items-center justify-center">
            <img
              src={IMAGES.zyvenOne}
              alt="ZYVEN ONE flagship wireless headphones"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain hero-headphone-cutout"
            />
          </div>

          <div className="flex flex-col items-center gap-3">
            <span className="text-xs font-semibold text-dark-primary">
              Direct from ZYVEN Store · In Stock
            </span>
            <h2 className="text-4xl sm:text-6xl font-bold tracking-tight text-dark-on-surface text-balance">
              Your sound. Your rules.
            </h2>
            <p className="text-3xl font-semibold text-dark-on-surface tabular-nums">$349</p>
            <p className="text-sm text-dark-on-surface-variant">
              Dispatches in 24 hours · Free 48h express shipping · 30-day returns · 2-year warranty
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              addToCart(
                {
                  productId: PRODUCTS[0].id,
                  name: PRODUCTS[0].name,
                  price: PRODUCTS[0].price,
                  image: PRODUCTS[0].image,
                  finish: 'Graphite',
                  edition: 'Standard Edition',
                  qty: 1,
                },
                true,
              )
            }
            className="inline-flex items-center justify-center gap-2.5 px-9 py-4 rounded-xl bg-dark-primary text-dark-on-primary text-sm font-semibold transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            <span>Buy ZYVEN ONE — $349</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </main>
  );
}
