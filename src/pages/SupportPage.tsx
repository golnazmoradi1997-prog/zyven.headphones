import { useEffect, useState, type FormEvent } from 'react';
import { ChevronDown } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { FAQ_ITEMS } from '../data/products';

type SupportTab = 'track' | 'rma' | 'faq';

export function SupportPage() {
  const { orders, activeOrderId, setActiveOrderId } = useStore();

  const [tab, setTab] = useState<SupportTab>('track');
  const [orderInput, setOrderInput] = useState(activeOrderId);
  const [trackedId, setTrackedId] = useState(activeOrderId);

  const [rmaType, setRmaType] = useState<'warranty' | 'return'>('warranty');
  const [rmaSerial, setRmaSerial] = useState('');
  const [rmaEmail, setRmaEmail] = useState('');
  const [rmaReason, setRmaReason] = useState('ANC / Acoustic Calibration Check');
  const [rmaSubmitted, setRmaSubmitted] = useState<string | null>(null);

  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);

  useEffect(() => {
    setOrderInput(activeOrderId);
    setTrackedId(activeOrderId);
  }, [activeOrderId]);

  const foundOrder = orders.find(
    (o) => o.id.toUpperCase() === trackedId.trim().toUpperCase(),
  );

  const handleTrackSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = orderInput.trim().toUpperCase() || 'ZYV-84920';
    setTrackedId(cleaned);
    setActiveOrderId(cleaned);
  };

  const handleRmaSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!rmaSerial.trim() || !rmaEmail.trim()) return;
    const rmaId = `ZYV-RMA-${Math.floor(100 + Math.random() * 899)}`;
    setRmaSubmitted(
      `${rmaType === 'warranty' ? 'Warranty' : 'Return'} #${rmaId} created. Prepaid DHL Express label sent to ${rmaEmail.trim()}.`,
    );
  };

  return (
    <main className="min-h-screen py-14 sm:py-16 px-5 sm:px-6 lg:px-8 bg-dark-surface">
      <div className="max-w-4xl mx-auto flex flex-col gap-10">
        {/* Header & Segmented Tabs */}
        <div className="flex flex-col items-center text-center gap-4">
          <span className="text-xs font-semibold text-dark-primary">
            ZYVEN Care · Self-Service Hub
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-dark-on-surface text-balance">
            How can we help?
          </h1>
          <p className="text-base text-dark-on-surface-variant max-w-xl leading-relaxed">
            Track your shipment, start a warranty or 30-day return request, or browse quick
            answers.
          </p>

          <div
            className="inline-flex flex-wrap justify-center gap-1 p-1.5 rounded-2xl glass-panel mt-2"
            role="tablist"
            aria-label="Support services"
          >
            {(
              [
                { id: 'track', label: 'Track Order' },
                { id: 'rma', label: 'Warranty & Return' },
                { id: 'faq', label: 'Quick Answers' },
              ] as const
            ).map((t) => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(t.id)}
                  className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-dark-primary text-dark-on-primary'
                      : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab 1: Track Order */}
        {tab === 'track' && (
          <section className="rounded-2xl glass-panel p-6 sm:p-8 flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-dark-primary">Live Express Courier</span>
              <h2 className="text-2xl font-semibold text-dark-on-surface">Track Your Shipment</h2>
            </div>

            <form onSubmit={handleTrackSubmit} className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={orderInput}
                onChange={(e) => setOrderInput(e.target.value)}
                placeholder="Enter Order ID (e.g. ZYV-84920)"
                aria-label="Order ID"
                className="flex-1 px-4 py-3 rounded-xl bg-dark-surface-container border border-white/15 text-dark-on-surface text-sm font-mono focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
              />
              <button
                type="submit"
                className="px-7 py-3 rounded-xl bg-dark-primary text-dark-on-primary text-sm font-semibold shrink-0 hover:opacity-95 transition-opacity cursor-pointer"
              >
                Track Order
              </button>
            </form>

            {foundOrder ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
                  <span className="text-lg font-semibold text-dark-on-surface">
                    Order #{foundOrder.id} · {foundOrder.status}
                  </span>
                  <span className="text-xs font-semibold text-dark-primary">{foundOrder.eta}</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                  {foundOrder.steps.map((s) => (
                    <div
                      key={s.title}
                      className={`p-4 rounded-xl border flex flex-col gap-1 ${
                        s.active
                          ? 'bg-dark-surface-container-high border-dark-primary'
                          : s.completed
                            ? 'bg-dark-surface-container border-dark-primary/50'
                            : 'bg-dark-surface-container border-white/10'
                      }`}
                    >
                      <span
                        className={`text-xs font-semibold ${
                          s.completed || s.active
                            ? 'text-dark-primary'
                            : 'text-dark-on-surface-variant'
                        }`}
                      >
                        {s.title}
                      </span>
                      <span
                        className={`text-xs ${
                          s.active ? 'text-dark-on-surface' : 'text-dark-on-surface-variant'
                        }`}
                      >
                        {s.detail}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="text-xs text-dark-on-surface-variant pt-1">
                  Recipient: <span className="text-dark-on-surface">{foundOrder.customerName}</span> ·{' '}
                  Total: <span className="text-dark-on-surface tabular-nums">${foundOrder.total}</span>
                </div>
              </>
            ) : (
              <div className="pt-4 border-t border-white/10 text-sm text-dark-on-surface-variant">
                Order #{trackedId} not found in recent records. Try{' '}
                <button
                  type="button"
                  onClick={() => {
                    setOrderInput('ZYV-84920');
                    setTrackedId('ZYV-84920');
                  }}
                  className="text-dark-primary font-semibold hover:underline cursor-pointer"
                >
                  ZYV-84920
                </button>
                .
              </div>
            )}
          </section>
        )}

        {/* Tab 2: Warranty & 30-Day Return */}
        {tab === 'rma' && (
          <section className="rounded-2xl glass-panel p-6 sm:p-8 flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-dark-primary">Self-Service Care</span>
              <h2 className="text-2xl font-semibold text-dark-on-surface">
                Warranty Claim or 30-Day Return
              </h2>
            </div>

            <form onSubmit={handleRmaSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRmaType('warranty')}
                  className={`py-3 px-4 rounded-xl text-sm font-semibold cursor-pointer transition-colors ${
                    rmaType === 'warranty'
                      ? 'bg-dark-primary text-dark-on-primary'
                      : 'glass-panel text-dark-on-surface-variant'
                  }`}
                >
                  2-Year Warranty
                </button>
                <button
                  type="button"
                  onClick={() => setRmaType('return')}
                  className={`py-3 px-4 rounded-xl text-sm font-semibold cursor-pointer transition-colors ${
                    rmaType === 'return'
                      ? 'bg-dark-primary text-dark-on-primary'
                      : 'glass-panel text-dark-on-surface-variant'
                  }`}
                >
                  30-Day Return
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <input
                  type="text"
                  required
                  value={rmaSerial}
                  onChange={(e) => setRmaSerial(e.target.value)}
                  placeholder="Serial or Order ID (e.g. ZYV-01-99482)"
                  aria-label="Serial or Order ID"
                  className="px-4 py-3 rounded-xl bg-dark-surface-container border border-white/15 text-dark-on-surface placeholder:text-dark-on-surface-variant text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                />
                <input
                  type="email"
                  required
                  value={rmaEmail}
                  onChange={(e) => setRmaEmail(e.target.value)}
                  placeholder="Email for Prepaid Courier Label"
                  aria-label="Email for label"
                  className="px-4 py-3 rounded-xl bg-dark-surface-container border border-white/15 text-dark-on-surface placeholder:text-dark-on-surface-variant text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                />
              </div>

              <select
                value={rmaReason}
                onChange={(e) => setRmaReason(e.target.value)}
                aria-label="Select reason"
                className="px-4 py-3 rounded-xl bg-dark-surface-container border border-white/15 text-dark-on-surface text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
              >
                <option>ANC / Acoustic Calibration Check</option>
                <option>Ear Cushion / Hinge Replacement</option>
                <option>30-Day Trial Return Label</option>
              </select>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-dark-primary text-dark-on-primary text-sm font-semibold hover:opacity-95 transition-opacity cursor-pointer"
              >
                Generate Prepaid Label
              </button>

              {rmaSubmitted && <p className="text-xs text-dark-primary">{rmaSubmitted}</p>}
            </form>
          </section>
        )}

        {/* Tab 3: Quick Answers FAQ */}
        {tab === 'faq' && (
          <section className="flex flex-col gap-3.5">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <button
                  key={item.q}
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                  className="w-full text-left p-6 rounded-2xl glass-panel flex flex-col gap-2.5 cursor-pointer hover:border-white/20 transition-colors"
                >
                  <div className="flex items-center justify-between gap-4 w-full">
                    <span className="text-lg font-semibold text-dark-on-surface">{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-dark-primary shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                  {isOpen && (
                    <p className="text-sm text-dark-on-surface-variant leading-relaxed">
                      {item.a}
                    </p>
                  )}
                </button>
              );
            })}
          </section>
        )}
      </div>
    </main>
  );
}
