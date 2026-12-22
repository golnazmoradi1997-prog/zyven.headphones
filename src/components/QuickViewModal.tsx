import { ArrowRight, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductImage } from './ProductVisual';

export function QuickViewModal() {
  const { quickViewProduct, closeQuickView, addToCart, navigate } = useStore();

  if (!quickViewProduct) return null;

  const { product, finish } = quickViewProduct;
  const finishObj = product.finishes.find((f) => f.name === finish) ?? product.finishes[0];
  const displayImg = finishObj?.image ?? product.image;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="qv-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-dark-surface-container-lowest/80 backdrop-blur-md"
      onClick={closeQuickView}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-dark-surface-container border border-white/12 p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 relative shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeQuickView}
          aria-label="Close quick view"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-xl bg-dark-surface-container-high border border-white/15 text-dark-on-surface flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="rounded-xl bg-dark-surface-container-lowest aspect-square overflow-hidden flex items-center justify-center">
          <ProductImage
            src={displayImg}
            alt={product.name}
            isCustomDock={product.isCustomDock}
            className="w-full h-full object-contain"
          />
        </div>

        <div className="flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-2.5 pr-6">
            <span className="text-xs font-medium text-dark-primary">
              In Stock · {finish} Finish
            </span>
            <h3 id="qv-title" className="text-3xl font-bold text-dark-on-surface">
              {product.name}
            </h3>
            <p className="text-2xl font-semibold text-dark-on-surface tabular-nums">
              ${product.price}
            </p>
            <p className="text-sm text-dark-on-surface-variant leading-relaxed">
              {product.longDescription}
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                addToCart(
                  {
                    productId: product.id,
                    name: product.name,
                    price: product.price,
                    image: displayImg,
                    isCustomDock: product.isCustomDock,
                    finish,
                    edition: product.editions[0]?.name ?? 'Standard Edition',
                    qty: 1,
                  },
                  true,
                );
                closeQuickView();
              }}
              className="w-full py-3.5 rounded-xl bg-dark-primary text-dark-on-primary text-sm font-semibold hover:opacity-95 transition-opacity cursor-pointer"
            >
              Add to Bag — ${product.price}
            </button>
            <button
              type="button"
              onClick={() => navigate('product', { productId: product.id })}
              className="w-full py-3 rounded-xl glass-panel text-dark-on-surface text-sm font-semibold hover:bg-dark-surface-container-highest/70 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>View Full Specs</span>
              <ArrowRight className="w-4 h-4 text-dark-primary" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
