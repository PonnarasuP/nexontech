import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  FileText,
  MessageCircle,
  Search,
  X,
} from 'lucide-react';
import {
  PRODUCTS,
  type FilterProductCategory,
  type ProductSample,
} from '../data/content';
import { Reveal } from './Motion';

const PRODUCT_CATEGORIES: FilterProductCategory[] = [
  'All',
  'Billing & Retail',
  'Excel Automation',
  'Trading & Finance',
  'Embedded & Plant',
];

interface ProductsSectionProps {
  selectedProduct: ProductSample | null;
  onSelectProduct: (product: ProductSample | null) => void;
  onRequestDemo: (product: ProductSample) => void;
  onOpenBrochure: () => void;
}

export function ProductsSection({
  selectedProduct,
  onSelectProduct,
  onRequestDemo,
  onOpenBrochure,
}: ProductsSectionProps) {
  const [category, setCategory] = useState<FilterProductCategory>('All');
  const [query, setQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((item) => {
      const matchesCategory =
        category === 'All' || item.category === category;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.target.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.stack.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  return (
    <section
      id="products"
      className="py-20 lg:py-28 border-b border-[#DCDFE6] dark:border-[#222630] bg-[#ECEEF2]/50 dark:bg-[#111318]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#2D7A00] dark:text-[#A3FF12] mb-2">
              Ready-to-Deploy &amp; Custom Samples
            </p>
            <h2 className="font-display font-bold tracking-tight text-[#111318] dark:text-[#F5F7FA] text-3xl lg:text-[2.5rem] leading-[1.12]">
              {PRODUCTS.length} automation &amp; software solutions built for SSI and MSMEs.
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] text-[#525866] dark:text-[#9CA3AF] leading-relaxed max-w-xl">
              Practical starting templates customized to your GST rules, Excel sheets, broker APIs, or factory test hardware. Ask for a free demo to review scope and rollout.
            </p>
          </div>

          {/* Search input */}
          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-[#6B7280] dark:text-[#8E96A4] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search billing, Excel, trading..."
              aria-label="Search product samples"
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-[#CFD4DE] dark:border-[#2A2F3A] bg-[#FFFFFF] dark:bg-[#15171C] text-[#111318] dark:text-[#F3F4F6] placeholder:text-[#788091] focus:border-[#2D7A00] dark:focus:border-[#A3FF12] transition-colors"
            />
          </div>
        </Reveal>

        {/* Category segmented control + live count */}
        <Reveal delay={80} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div
            role="tablist"
            aria-label="Filter product samples by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg border border-[#DCDFE6] dark:border-[#2A2F3A] bg-[#FFFFFF] dark:bg-[#15171C] self-start"
          >
            {PRODUCT_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#111318] dark:bg-[#A3FF12] text-[#FFFFFF] dark:text-[#0B0C0F]'
                      : 'text-[#525866] dark:text-[#9CA3AF] hover:text-[#111318] dark:hover:text-[#F3F4F6]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <p className="text-xs sm:text-sm text-[#525866] dark:text-[#9CA3AF] tabular-nums">
            Showing {filteredProducts.length} of {PRODUCTS.length} samples
          </p>
        </Reveal>

        {/* Product catalog grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-xl border border-[#DCDFE6] dark:border-[#262A33] bg-[#FFFFFF] dark:bg-[#15171C] p-12 text-center">
            <p className="font-display font-semibold text-lg text-[#111318] dark:text-[#F5F7FA]">
              No matching samples found
            </p>
            <p className="mt-2 text-sm text-[#525866] dark:text-[#9CA3AF]">
              Try another keyword or clear your search filter. We also build custom tools from scratch.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('All');
                setQuery('');
              }}
              className="mt-5 px-4 py-2 text-sm font-medium rounded-md border border-[#DCDFE6] dark:border-[#2A2F3A] text-[#111318] dark:text-[#F3F4F6] hover:bg-[#ECEEF2] dark:hover:bg-[#1E222B] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProducts.map((product, idx) => (
              <article
                key={`${category}-${product.id}`}
                style={{ animationDelay: `${Math.min(idx * 40, 320)}ms` }}
                onClick={() => onSelectProduct(product)}
                className="nt-card-enter nt-card-lift group cursor-pointer rounded-xl border border-[#DCDFE6] dark:border-[#262A33] bg-[#FFFFFF] dark:bg-[#15171C] p-6 flex flex-col justify-between hover:border-[#2D7A00]/60 dark:hover:border-[#A3FF12]/60"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-[#525866] dark:text-[#9CA3AF] mb-3">
                    <span className="font-mono tabular-nums text-[#2D7A00] dark:text-[#A3FF12]">
                      {product.index}
                    </span>
                    <span className="truncate">{product.category}</span>
                  </div>

                  <h3 className="font-display font-semibold text-lg leading-snug tracking-tight text-[#111318] dark:text-[#F5F7FA] group-hover:text-[#2D7A00] dark:group-hover:text-[#A3FF12] transition-colors">
                    {product.name}
                  </h3>

                  <p className="mt-1 text-xs text-[#525866] dark:text-[#9CA3AF]">
                    {product.target}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#454B57] dark:text-[#B4BBC8]">
                    {product.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#ECEEF2] dark:border-[#222630] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRequestDemo(product);
                    }}
                    className="inline-flex items-center px-3 py-1.5 text-xs font-semibold rounded-md bg-[#A3FF12] text-[#0B0C0F] hover:bg-[#B4FF3D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Ask for Free Demo
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProduct(product);
                    }}
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#111318] dark:text-[#F3F4F6] group-hover:text-[#2D7A00] dark:group-hover:text-[#A3FF12] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Details
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-[#525866] dark:text-[#9CA3AF] max-w-2xl">
            Pricing and rollout timelines depend on your workflow size, integrations, and on-site hardware setup. Ask for a free demo via WhatsApp or the contact form for a tailored walkthrough and quote.
          </p>
          <button
            type="button"
            onClick={onOpenBrochure}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-md border border-[#DCDFE6] dark:border-[#2A2F3A] bg-[#FFFFFF] dark:bg-[#15171C] text-[#111318] dark:text-[#F3F4F6] hover:border-[#2D7A00] dark:hover:border-[#A3FF12] transition-colors self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-[#2D7A00] dark:text-[#A3FF12]" aria-hidden="true" />
            Download Company Brochure
          </button>
        </div>
      </div>

      {/* Product Sample Detail Modal */}
      {selectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          className="nt-modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm"
          onClick={() => onSelectProduct(null)}
        >
          <div
            className="nt-modal-panel relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl border border-[#DCDFE6] dark:border-[#2A2F3A] bg-[#FFFFFF] dark:bg-[#13151A] text-[#111318] dark:text-[#F3F4F6] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 border-b border-[#DCDFE6] dark:border-[#262A33] bg-[#FFFFFF]/95 dark:bg-[#13151A]/95 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-xs text-[#525866] dark:text-[#9CA3AF] truncate">
                <span className="font-mono text-[#2D7A00] dark:text-[#A3FF12]">
                  {selectedProduct.index}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{selectedProduct.category}</span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{selectedProduct.target}</span>
              </div>
              <button
                type="button"
                aria-label="Close product details"
                onClick={() => onSelectProduct(null)}
                className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#DCDFE6] dark:border-[#2A2F3A] hover:bg-[#ECEEF2] dark:hover:bg-[#1E222B] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h3
                  id="product-modal-title"
                  className="font-display font-bold text-2xl sm:text-3xl tracking-tight leading-tight"
                >
                  {selectedProduct.name}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#454B57] dark:text-[#C5CBD6]">
                  {selectedProduct.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-[#DCDFE6] dark:border-[#262A33]">
                <div>
                  <div className="text-xs text-[#525866] dark:text-[#9CA3AF]">
                    Pricing
                  </div>
                  <div className="font-display font-semibold text-base text-[#2D7A00] dark:text-[#A3FF12] mt-1">
                    Ask for Free Demo
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#525866] dark:text-[#9CA3AF]">
                    Rollout
                  </div>
                  <div className="font-display font-semibold text-base text-[#111318] dark:text-[#F3F4F6] mt-1">
                    Custom Scope
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#525866] dark:text-[#9CA3AF]">
                    Deployment
                  </div>
                  <div className="font-medium text-sm text-[#111318] dark:text-[#F3F4F6] mt-1">
                    {selectedProduct.deployment}
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-display font-semibold text-base mb-3">
                  Included Capabilities
                </h4>
                <ul className="space-y-2.5">
                  {selectedProduct.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex gap-3 text-sm leading-relaxed text-[#454B57] dark:text-[#C5CBD6]"
                    >
                      <span
                        aria-hidden="true"
                        className="font-mono text-[#2D7A00] dark:text-[#A3FF12] shrink-0"
                      >
                        —
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#DCDFE6] dark:border-[#262A33]">
                <p className="text-xs text-[#525866] dark:text-[#9CA3AF] mb-1">
                  Technology Stack
                </p>
                <p className="font-mono text-xs sm:text-sm text-[#111318] dark:text-[#E5E7EB]">
                  {selectedProduct.stack}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`https://wa.me/919962783386?text=${encodeURIComponent(
                    `Hello NexonTech, I would like to ask for a free demo for: ${selectedProduct.name} (${selectedProduct.category}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-md bg-[#A3FF12] text-[#0B0C0F] hover:bg-[#B4FF3D] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  Ask for Free Demo on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    onRequestDemo(selectedProduct);
                    onSelectProduct(null);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-md border border-[#DCDFE6] dark:border-[#2A2F3A] text-[#111318] dark:text-[#F3F4F6] hover:bg-[#ECEEF2] dark:hover:bg-[#1E222B] transition-colors cursor-pointer"
                >
                  Ask for Free Demo
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
