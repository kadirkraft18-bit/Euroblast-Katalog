import { useState } from 'react';
import { ArrowUpRight, Wrench } from 'lucide-react';
import type { CatalogProduct } from '../data/catalogData';

import { UI_STRINGS, type Language } from '../data/catalogTranslations';

interface ProductCardProps {
  product: CatalogProduct;
  onSelect: (product: CatalogProduct) => void;
  compact?: boolean;
  lang?: Language;
}

export function ProductCard({
  product,
  onSelect,
  compact = false,
  lang = 'tr',
}: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const t = UI_STRINGS[lang];

  return (
    <button
      type="button"
      onClick={() => onSelect(product)}
      className="group w-full text-left bg-white border border-[#E2E8F0] hover:border-[#F08535]/70 rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_-6px_rgba(29,79,110,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F08535] flex flex-col overflow-hidden"
    >
      {/* Top Studio Image Frame */}
      <div
        className={`relative w-full bg-white border-b border-[#F1F5F9] flex items-center justify-center overflow-hidden ${
          compact ? 'h-24 sm:h-32 lg:h-36 p-2 sm:p-2.5' : 'h-32 sm:h-40 p-3'
        }`}
      >
        {!imgError ? (
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : (
          <div className="flex flex-col items-center justify-center gap-1.5 text-[#64748B] bg-[#F8FAFC] w-full h-full rounded-lg">
            <Wrench className="w-6 h-6 text-[#1D4F6E]/60" />
            <span className="text-xs font-medium text-center px-3 line-clamp-1">{product.name}</span>
          </div>
        )}

        <span
          aria-hidden="true"
          className="absolute top-2.5 right-2.5 inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-[#1D4F6E] opacity-0 group-hover:opacity-100 transition-opacity duration-150"
        >
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>

      {/* Product Title & 2-3 Line Technical Specs */}
      <div className="p-3 sm:p-3.5 flex flex-col flex-1 justify-between gap-1.5 bg-[#FAFBFD]">
        <div>
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#64748B] truncate">
            <span className="text-[#1D4F6E] font-semibold">{product.brand}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums truncate">{product.code}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums shrink-0">{t.pageAbbr}{product.pdfPage}</span>
          </div>

          <h3 className="mt-0.5 text-[14px] sm:text-[15px] font-bold text-[#0F172A] leading-snug line-clamp-1 group-hover:text-[#1D4F6E] transition-colors">
            {product.name}
          </h3>
        </div>

        {/* 2–3 Lines of Technical Information */}
        <div className="pt-1.5 border-t border-[#E2E8F0]/80 space-y-0.5">
          {product.specs.map((line, idx) => (
            <p
              key={idx}
              className="text-[11.5px] sm:text-[12px] leading-[1.35] text-[#475569] tabular-nums line-clamp-1"
              title={line}
            >
              {line}
            </p>
          ))}
        </div>
      </div>
    </button>
  );
}
