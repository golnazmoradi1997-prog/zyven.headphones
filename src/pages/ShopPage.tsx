import { useMemo, useState, type MouseEvent } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { ProductImage } from '../components/ProductVisual';
import { useStore } from '../context/StoreContext';
import { COMPARISON_ROWS, PRODUCTS } from '../data/products';
import type { FinishName, ProductCategory } from '../types/store';

type FilterValue = 'all' | ProductCategory;
type SortValue = 'featured' | 'price-asc' | 'price-desc';

const CATEGORY_TABS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: `All Audio (${PRODUCTS.length})` },
  { value: 'anc', label: 'Wireless ANC' },
  { value: 'studio', label: 'Studio Reference' },
  { value: 'accessories', label: 'Accessories' },
];

export function ShopPage() {
  const { navigate } = useStore();

  const [category, setCategory] = useState<FilterValue>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortValue>('featured');
  const [selectedFinishes, setSelectedFinishes] = useState<Record<string, FinishName>>(() =>
    Object.fromEntries(PRODUCTS.map((p) => [p.id, p.finishes[0].name])),
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const catOk = category === 'all' || p.category === category;
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q);
      return catOk && qOk;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [category, searchQuery, sortBy]);

  const handleCardTilt = (e: MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateY(${(x * 7).toFixed(2)}deg) rotateX(${(
      -y * 7
    ).toFixed(2)}deg) translateY(-4px)`;
  };

  const resetCardTilt = (e: MouseEvent<HTMLElement>) => {
    e.currentTarget.style.transform = '';
  };

  return (
    <main className="min-h-screen bg-dark-surface">
      {/* Filter & Sort Toolbar */}
      <section className="py-6 px-5 sm:px-6 lg:px-8 bg-dark-surface border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Product categories"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = category === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab.value)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:flex-none">
              <Search
                className="w-4 h-4 text-dark-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search models..."
                aria-label="Search headphones"
                className="w-full sm:w-56 pl-10 pr-4 py-2.5 rounded-xl glass-panel text-dark-on-surface placeholder:text-dark-on-surface-variant text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortValue)}
              aria-label="Sort products"
              className="px-4 py-2.5 rounded-xl glass-panel bg-dark-surface-container text-dark-on-surface text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="py-12 sm:py-16 px-5 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {filteredProducts.length === 0 ? (
            <div className="rounded-2xl glass-panel p-12 text-center flex flex-col items-center gap-4">
              <p className="text-lg font-semibold text-dark-on-surface">
                No audio models match your filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('all');
                  setSearchQuery('');
                }}
                className="px-5 py-2.5 rounded-xl bg-dark-primary text-dark-on-primary text-sm font-semibold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {filteredProducts.map((product) => {
                const activeFinish =
                  selectedFinishes[product.id] ?? product.finishes[0].name;
                const finishObj =
                  product.finishes.find((f) => f.name === activeFinish) ??
                  product.finishes[0];
                const displayImg = finishObj?.image ?? product.image;

                return (
                  <article
                    key={product.id}
                    onMouseMove={handleCardTilt}
                    onMouseLeave={resetCardTilt}
                    onClick={() => navigate('product', { productId: product.id })}
                    className="catalog-card group cursor-pointer rounded-2xl glass-panel p-6 flex flex-col justify-between gap-5 transition-all duration-200 hover:border-dark-primary/50 hover:shadow-[0_20px_50px_rgba(96,165,250,0.14)]"
                  >
                    <div className="flex flex-col gap-4">
                      <div className="relative rounded-xl bg-dark-surface-container-lowest/80 overflow-hidden aspect-square flex items-center justify-center">
                        <ProductImage
                          src={displayImg}
                          alt={product.name}
                          isCustomDock={product.isCustomDock}
                          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-dark-surface-container/85 border border-white/10 text-xs font-medium text-dark-on-surface opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                          <span>View</span>
                          <ArrowRight className="w-3.5 h-3.5 text-dark-primary" />
                        </span>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <span className="text-xs text-dark-on-surface-variant">
                          {product.kicker} · SKU {product.sku}
                        </span>
                        <div className="flex items-baseline justify-between gap-3">
                          <h2 className="text-2xl font-bold text-dark-on-surface group-hover:text-dark-primary transition-colors">
                            {product.name}
                          </h2>
                          <span className="text-xl font-semibold text-dark-on-surface tabular-nums">
                            ${product.price}
                          </span>
                        </div>
                        <span className="text-xs text-dark-tertiary tabular-nums">
                          {product.rating.toFixed(1)} rating ({product.reviewCount.toLocaleString()})
                        </span>
                        <p className="text-sm text-dark-on-surface-variant leading-relaxed mt-1">
                          {product.description}
                        </p>
                      </div>
                    </div>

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
          )}
        </div>
      </section>

      {/* Side-by-Side Spec Comparison Table */}
      <section className="py-16 px-5 sm:px-6 lg:px-8 bg-dark-surface-container-low border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col gap-6">
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-dark-primary">Technical Comparison</span>
            <h2 className="text-2xl sm:text-4xl font-bold text-dark-on-surface">
              Compare ZYVEN Models
            </h2>
          </div>

          <div className="rounded-2xl glass-panel overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="p-5 text-xs font-semibold text-dark-on-surface-variant">
                    Specification
                  </th>
                  <th className="p-5 text-lg font-semibold text-dark-on-surface">ZYVEN ONE</th>
                  <th className="p-5 text-lg font-semibold text-dark-on-surface">ZYVEN PRO</th>
                  <th className="p-5 text-lg font-semibold text-dark-on-surface">ZYVEN AIR</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.spec}>
                    <td className="p-5 text-sm text-dark-on-surface-variant">{row.spec}</td>
                    <td
                      className={`p-5 text-sm tabular-nums ${
                        row.highlight === 'one-pro'
                          ? 'text-dark-primary font-medium'
                          : 'text-dark-on-surface'
                      }`}
                    >
                      {row.one}
                    </td>
                    <td
                      className={`p-5 text-sm tabular-nums ${
                        row.highlight === 'one-pro'
                          ? 'text-dark-primary font-medium'
                          : 'text-dark-on-surface'
                      }`}
                    >
                      {row.pro}
                    </td>
                    <td
                      className={`p-5 text-sm tabular-nums ${
                        row.highlight === 'air'
                          ? 'text-dark-primary font-medium'
                          : 'text-dark-on-surface'
                      }`}
                    >
                      {row.air}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}
