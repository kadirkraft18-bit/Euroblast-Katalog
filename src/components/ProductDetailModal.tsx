import { useEffect, useState } from 'react';
import { ExternalLink, FileText, X, Wrench } from 'lucide-react';
import { type CatalogProduct } from '../data/catalogData';
import { getLocalizedCategories, UI_STRINGS, type Language } from '../data/catalogTranslations';

interface ProductDetailModalProps {
  product: CatalogProduct | null;
  lang: Language;
  onClose: () => void;
}

export function ProductDetailModal({ product, lang, onClose }: ProductDetailModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const t = UI_STRINGS[lang];
  const category = getLocalizedCategories(lang).find((c) => c.id === product.categoryId);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0F172A]/55 backdrop-blur-xs p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className="w-full sm:max-w-2xl max-h-[90dvh] bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl border border-[#E2E8F0] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-[#1D4F6E] text-white shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[11px] text-white/80 font-medium">
              <span>{category?.label}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-[#F08535] font-semibold">
                {product.brand} {product.code}
              </span>
            </div>
            <h2
              id="product-modal-title"
              className="font-display text-base sm:text-lg font-bold leading-snug truncate"
            >
              {product.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeModalAria}
            className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="p-5 overflow-y-auto space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
            {/* Image */}
            <div className="sm:col-span-5 bg-white border border-[#E2E8F0] rounded-xl p-3 flex items-center justify-center min-h-[180px]">
              {!imgError ? (
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="max-h-48 w-auto object-contain"
                />
              ) : (
                <div className="flex flex-col items-center gap-2 text-[#64748B]">
                  <Wrench className="w-8 h-8 text-[#1D4F6E]/60" />
                  <span className="text-xs">{product.name}</span>
                </div>
              )}
            </div>

            {/* Key Specs & Summary */}
            <div className="sm:col-span-7 flex flex-col justify-between gap-3">
              <div>
                <h3 className="text-xs font-semibold text-[#1D4F6E] tracking-wide uppercase">
                  {t.highlightsHeading}
                </h3>
                <ul className="mt-2 space-y-1.5">
                  {product.specs.map((spec, idx) => (
                    <li
                      key={idx}
                      className="text-[13px] text-[#0F172A] bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg px-3 py-1.5 tabular-nums"
                    >
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-[13px] leading-relaxed text-[#475569]">{product.description}</p>
            </div>
          </div>

          {/* Optional Variant Table from PDF */}
          {product.variants && product.variants.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold text-[#1D4F6E] tracking-wide uppercase mb-2">
                {t.modelsHeading}
              </h3>
              <div className="border border-[#E2E8F0] rounded-xl overflow-hidden">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#1D4F6E] text-white">
                      <th className="py-2 px-3 font-semibold">{t.colCode}</th>
                      <th className="py-2 px-3 font-semibold">{t.colModel}</th>
                      <th className="py-2 px-3 font-semibold">{t.colDetail}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {product.variants.map((v, i) => (
                      <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFC]'}>
                        <td className="py-2 px-3 font-mono font-semibold text-[#1D4F6E] tabular-nums whitespace-nowrap">
                          {v.code}
                        </td>
                        <td className="py-2 px-3 font-medium text-[#0F172A] whitespace-nowrap">
                          {v.model}
                        </td>
                        <td className="py-2 px-3 text-[#475569] tabular-nums">{v.detail}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-5 py-3.5 bg-[#F8FAFC] border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <span className="text-xs text-[#64748B] font-mono tabular-nums">
            {t.pdfRefLabel} {product.pdfPage}
          </span>
          <div className="flex items-center gap-2.5">
            <a
              href={`/assets/aistudio/EUROBLAST-2026-50MB_b997e7ba.pdf#page=${product.pdfPage}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg border border-[#1D4F6E]/25 bg-white hover:bg-[#1D4F6E]/5 text-[#1D4F6E] text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>
                {t.pdfPageBtn} {product.pdfPage}
              </span>
              <ExternalLink className="w-3 h-3 opacity-70" />
            </a>
            <a
              href={`mailto:info@euroblast.com.tr?subject=${t.quoteSubject}%20-%20${encodeURIComponent(
                product.name
              )}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-lg bg-[#F08535] hover:bg-[#D96E1F] text-white text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <span>{t.requestQuote}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
