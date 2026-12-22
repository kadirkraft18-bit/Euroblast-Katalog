import { ArrowRight, BookOpen, Building2, Globe, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { type CatalogProduct, type CategoryId } from '../data/catalogData';
import { getLocalizedCategories, UI_STRINGS, type Language } from '../data/catalogTranslations';
import type { BookPage } from '../utils/bookPages';
import { ProductCard } from './ProductCard';

interface BookPageViewProps {
  page: BookPage;
  side: 'left' | 'right' | 'single';
  lang: Language;
  onSelectProduct: (product: CatalogProduct) => void;
  onJumpToPageIndex: (pageIndex: number) => void;
  onNextPage: () => void;
}

export function BookPageView({
  page,
  side,
  lang,
  onSelectProduct,
  onJumpToPageIndex,
  onNextPage,
}: BookPageViewProps) {
  const t = UI_STRINGS[lang];
  const localizedCategories = getLocalizedCategories(lang);

  const spineShadow =
    side === 'left'
      ? 'shadow-[inset_-14px_0_24px_-14px_rgba(15,23,42,0.12)]'
      : side === 'right'
      ? 'shadow-[inset_14px_0_24px_-14px_rgba(15,23,42,0.12)]'
      : '';

  if (page.type === 'cover') {
    return (
      <div
        className={`relative h-full w-full bg-[#1D4F6E] text-white flex flex-col justify-between overflow-hidden ${spineShadow}`}
      >
        {/* Top Corporate Orange Accent Stripe */}
        <div className="h-2 w-full bg-[#F08535] shrink-0" />

        {/* Main Cover Content */}
        <div className="flex-1 flex flex-col justify-between p-5 sm:p-7 gap-4 overflow-hidden">
          {/* Header Row */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight leading-none">
                <span className="text-white">EURO</span>
                <span className="text-[#F08535]">BLAST</span>
              </div>
              <p className="mt-1 text-[11px] sm:text-xs tracking-wider text-white/80 font-medium">
                {t.companySub}
              </p>
            </div>
            <div className="text-right font-mono text-xs tabular-nums text-white/85">
              <div>2026</div>
              <div className="text-[#F08535] font-semibold">{t.coverTag}</div>
            </div>
          </div>

          {/* Real PDF Cover Showcase Visual */}
          <div className="relative flex-1 min-h-0 flex items-center justify-center rounded-xl overflow-hidden bg-white p-1.5 shadow-lg">
            <img
              src="/assets/products/cover_hero.jpg"
              alt={t.coverAlt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-contain rounded-lg"
            />
          </div>

          {/* Cover Bottom Action */}
          <div className="flex items-center justify-between gap-4 pt-2 border-t border-white/15">
            <div>
              <h1 className="font-display text-base sm:text-lg font-bold text-white leading-tight">
                {t.coverHeadline}
              </h1>
              <p className="text-xs text-white/75 mt-0.5">{t.coverDesc}</p>
            </div>
            <button
              type="button"
              onClick={onNextPage}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-[#F08535] hover:bg-[#D96E1F] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 shadow-sm cursor-pointer"
            >
              <span>{t.openCatalog}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (page.type === 'about') {
    return (
      <div className={`relative h-full w-full bg-white flex flex-col justify-between p-5 sm:p-7 ${spineShadow}`}>
        <div>
          {/* Top Euroblast Header Bar */}
          <div className="flex items-center justify-between pb-3 border-b-2 border-[#1D4F6E]">
            <div>
              <span className="font-display text-lg font-extrabold tracking-tight">
                <span className="text-[#1D4F6E]">EURO</span>
                <span className="text-[#F08535]">BLAST</span>
              </span>
              <span className="block text-[10px] tracking-wider text-[#64748B]">
                {t.companySub}
              </span>
            </div>
            <span className="text-xs font-mono tabular-nums text-[#64748B]">
              {t.pageAbbr} {page.pageNumber}
            </span>
          </div>

          <h2 className="mt-5 font-display text-2xl sm:text-[26px] font-bold text-[#F08535] tracking-tight">
            {t.aboutTitle}
          </h2>

          <div className="mt-3.5 space-y-3 text-[13px] sm:text-[13.5px] leading-relaxed text-[#334155]">
            <p>{t.aboutP1}</p>
            <p>
              {t.aboutP2Before}
              <strong className="text-[#1D4F6E]">{t.aboutP2Brand}</strong>
              {t.aboutP2After}
            </p>
            <p>
              {t.aboutP3Before}
              <strong className="text-[#1D4F6E]">{t.aboutP3Brand}</strong>
              {t.aboutP3After}
            </p>
          </div>

          {/* Core Pillars */}
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
              <div className="flex items-center gap-2 text-xs font-bold text-[#1D4F6E]">
                <Building2 className="w-4 h-4 text-[#F08535] shrink-0" />
                <span>{t.pillar1Title}</span>
              </div>
              <p className="mt-1 text-[11.5px] text-[#475569] leading-snug">{t.pillar1Desc}</p>
            </div>
            <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
              <div className="flex items-center gap-2 text-xs font-bold text-[#1D4F6E]">
                <ShieldCheck className="w-4 h-4 text-[#F08535] shrink-0" />
                <span>{t.pillar2Title}</span>
              </div>
              <p className="mt-1 text-[11.5px] text-[#475569] leading-snug">{t.pillar2Desc}</p>
            </div>
          </div>
        </div>

        {/* Page Footer */}
        <div className="pt-3 border-t border-[#F08535]/50 flex items-center justify-between text-[11px] text-[#64748B]">
          <span className="font-medium text-[#1D4F6E]">EUROBLAST {t.companySub}</span>
          <span className="font-mono">www.euroblast.com.tr</span>
        </div>
      </div>
    );
  }

  if (page.type === 'toc') {
    const categories = localizedCategories.filter((c) => c.id !== 'all');
    return (
      <div className={`relative h-full w-full bg-white flex flex-col justify-between p-5 sm:p-7 ${spineShadow}`}>
        <div className="flex-1 flex flex-col min-h-0">
          <div className="flex items-center justify-between pb-3 border-b-2 border-[#1D4F6E]">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#F08535]" />
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1D4F6E] tracking-tight">
                {t.tocTitle}
              </h2>
            </div>
            <span className="text-xs font-mono tabular-nums text-[#64748B]">
              {t.pageAbbr} {page.pageNumber}
            </span>
          </div>

          <p className="mt-2.5 text-xs text-[#64748B]">{t.tocHint}</p>

          <div className="mt-3 flex-1 overflow-y-auto no-scrollbar divide-y divide-[#F1F5F9]">
            {categories.map((cat, idx) => {
              const targetIdx = page.categoryStartPages[cat.id as Exclude<CategoryId, 'all'>];
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => typeof targetIdx === 'number' && onJumpToPageIndex(targetIdx)}
                  className="w-full py-2.5 px-2 -mx-2 rounded-lg flex items-center justify-between gap-3 text-left hover:bg-[#FEF4EC] transition-colors group cursor-pointer"
                >
                  <div className="flex items-baseline gap-2.5 min-w-0">
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#F08535] shrink-0">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-semibold text-[#0F172A] group-hover:text-[#1D4F6E] truncate">
                        {cat.label}
                      </div>
                      <div className="text-[11px] text-[#64748B] truncate">{cat.description}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono text-[11px] tabular-nums text-[#64748B]">
                      {typeof targetIdx === 'number' ? `${t.pageAbbr}${targetIdx + 1}` : cat.pdfRange}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#1D4F6E] opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-3 border-t border-[#F08535]/50 flex items-center justify-between text-[11px] text-[#64748B]">
          <span>{t.tocFooterLeft}</span>
          <span className="font-mono tabular-nums">info@euroblast.com.tr</span>
        </div>
      </div>
    );
  }

  if (page.type === 'back-cover') {
    return (
      <div
        className={`relative h-full w-full bg-[#1D4F6E] text-white flex flex-col justify-between p-5 sm:p-8 ${spineShadow}`}
      >
        <div className="flex items-center justify-between border-b border-white/15 pb-4">
          <div className="font-display text-xl font-extrabold tracking-tight">
            <span className="text-white">EURO</span>
            <span className="text-[#F08535]">BLAST</span>
          </div>
          <span className="font-mono text-xs tabular-nums text-white/70">
            {t.pageAbbr} {page.pageNumber}
          </span>
        </div>

        <div className="space-y-5 my-auto">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#F08535] uppercase">
              {t.contactEyebrow}
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-white leading-tight">
              {lang === 'tr'
                ? 'Euroblast Makine Sanayi Ticaret A.Ş.'
                : 'Euroblast Machinery Industry & Trade Inc.'}
            </h2>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-white/90">
            <div className="p-3.5 rounded-xl bg-white/10 border border-white/10 space-y-1.5">
              <div className="flex items-center gap-2 font-semibold text-[#F08535]">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>{t.hqTitle}</span>
              </div>
              <p className="text-white/85">{t.hqAddress}</p>
              <div className="flex items-center gap-2 text-white/80 font-mono text-xs tabular-nums pt-0.5">
                <Phone className="w-3.5 h-3.5" />
                <span>{t.phoneLine}</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-white/10 border border-white/10 space-y-1.5">
              <div className="flex items-center gap-2 font-semibold text-[#F08535]">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>{t.ankaraTitle}</span>
              </div>
              <p className="text-white/85">{t.ankaraAddress}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-white/85 pt-1">
            <a
              href="https://www.euroblast.com.tr"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#F08535] transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-[#F08535]" />
              <span>www.euroblast.com.tr</span>
            </a>
            <a
              href="mailto:info@euroblast.com.tr"
              className="inline-flex items-center gap-1.5 hover:text-[#F08535] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#F08535]" />
              <span>info@euroblast.com.tr</span>
            </a>
          </div>
        </div>

        <div className="pt-4 border-t border-white/15 flex items-center justify-between gap-4">
          <div className="text-[11px] text-white/75">
            {t.groupCompanies}{' '}
            <span className="text-white font-medium">Kraft Teknik · Euroblast · Kern Elektronik</span>
          </div>
          <button
            type="button"
            onClick={() => onJumpToPageIndex(0)}
            className="px-3.5 py-2 min-h-[40px] rounded-lg bg-[#F08535] hover:bg-[#D96E1F] text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            {t.backToTop}
          </button>
        </div>
      </div>
    );
  }

  // Products Page
  return (
    <div className={`relative h-full w-full bg-white flex flex-col justify-between p-4 sm:p-6 ${spineShadow}`}>
      {/* Authentic Euroblast Orange Top Category Bar */}
      <div className="shrink-0">
        <div className="flex items-center justify-between gap-3 px-3.5 py-2 rounded-lg bg-[#F08535] text-white">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-display text-sm sm:text-[15px] font-bold truncate">
              {page.sectionTitle}
            </span>
          </div>
          <span className="font-mono text-[11px] tabular-nums text-white/90 shrink-0">
            {page.sectionCode}
          </span>
        </div>
        <div className="h-[2px] w-full bg-[#1D4F6E] mt-1 rounded-full" />
      </div>

      {/* Product Cards Grid (2 products per page) */}
      <div
        className={`flex-1 min-h-0 py-3 grid gap-3 overflow-y-auto no-scrollbar ${
          page.products.length === 1 ? 'grid-cols-1 content-start' : 'grid-cols-1 grid-rows-2'
        }`}
      >
        {page.products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            lang={lang}
            onSelect={onSelectProduct}
            compact={page.products.length > 1}
          />
        ))}
      </div>

      {/* Authentic Euroblast Corporate Page Footer */}
      <div className="shrink-0 pt-2 border-t border-[#F08535]/60 flex items-center justify-between text-[11px] text-[#64748B]">
        <div className="flex items-center gap-1.5 font-display font-bold tracking-tight">
          <span className="text-[#1D4F6E]">EURO</span>
          <span className="text-[#F08535]">BLAST</span>
          <span className="font-sans font-normal text-[#64748B] hidden sm:inline">
            {t.companyFooterShort}
          </span>
        </div>
        <span className="font-mono font-medium tabular-nums text-[#1D4F6E]">
          {t.pagePrefix} {page.pageNumber}
        </span>
      </div>
    </div>
  );
}
