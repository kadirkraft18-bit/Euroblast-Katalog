import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  FileDown,
  List,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import { BookPageView } from './components/BookPageView';
import { ProductDetailModal } from './components/ProductDetailModal';
import {
  CATALOG_PRODUCTS,
  type CatalogProduct,
  type CategoryId,
} from './data/catalogData';
import {
  getLocalizedCategories,
  getLocalizedProducts,
  UI_STRINGS,
  type Language,
} from './data/catalogTranslations';
import {
  buildBookPages,
  buildDesktopSpreads,
  filterCatalogProducts,
} from './utils/bookPages';

const STORAGE_LANG_KEY = 'euroblast-catalog-lang';

function readInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
    if (saved === 'en' || saved === 'tr') return saved;
  } catch {
    // Ignore storage errors in restricted environments
  }
  return 'tr';
}

export default function App() {
  const [language, setLanguage] = useState<Language>(readInitialLanguage);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [desktopSpreadIndex, setDesktopSpreadIndex] = useState(0);
  const [mobilePageIndex, setMobilePageIndex] = useState(0);
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev' | null>(null);
  const [flipKey, setFlipKey] = useState(0);
  const [activeProductId, setActiveProductId] = useState<string | null>(null);
  const [tocDrawerOpen, setTocDrawerOpen] = useState(false);

  // Touch swipe state for mobile page turning
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const t = UI_STRINGS[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.htmlTitle;
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, language);
    } catch {
      // Ignore storage errors
    }
  }, [language, t.htmlTitle]);

  const categories = useMemo(() => getLocalizedCategories(language), [language]);
  const allLocalizedProducts = useMemo(() => getLocalizedProducts(language), [language]);

  const activeProduct = useMemo(
    () =>
      activeProductId
        ? allLocalizedProducts.find((p) => p.id === activeProductId) ?? null
        : null,
    [activeProductId, allLocalizedProducts]
  );

  const handleSelectProduct = useCallback((product: CatalogProduct) => {
    setActiveProductId(product.id);
  }, []);

  const isFiltered = searchQuery.trim().length > 0 || selectedCategory !== 'all';

  const filteredProducts = useMemo(
    () => filterCatalogProducts(searchQuery, selectedCategory, language),
    [searchQuery, selectedCategory, language]
  );

  const { pages, categoryStartPages } = useMemo(
    () => buildBookPages(filteredProducts, isFiltered, language),
    [filteredProducts, isFiltered, language]
  );

  const desktopSpreads = useMemo(
    () => buildDesktopSpreads(pages, isFiltered),
    [pages, isFiltered]
  );

  // Reset to first page whenever filters or search query change
  useEffect(() => {
    setDesktopSpreadIndex(0);
    setMobilePageIndex(0);
  }, [searchQuery, selectedCategory]);

  // Clamp indices safely
  const safeSpreadIndex = Math.min(desktopSpreadIndex, Math.max(0, desktopSpreads.length - 1));
  const safeMobileIndex = Math.min(mobilePageIndex, Math.max(0, pages.length - 1));

  const currentSpread = desktopSpreads[safeSpreadIndex] ?? null;
  const currentMobilePage = pages[safeMobileIndex] ?? null;

  const triggerFlip = useCallback((dir: 'next' | 'prev') => {
    setFlipDirection(dir);
    setFlipKey((k) => k + 1);
  }, []);

  const goDesktopNext = useCallback(() => {
    if (safeSpreadIndex < desktopSpreads.length - 1) {
      triggerFlip('next');
      setDesktopSpreadIndex((i) => Math.min(i + 1, desktopSpreads.length - 1));
    }
  }, [safeSpreadIndex, desktopSpreads.length, triggerFlip]);

  const goDesktopPrev = useCallback(() => {
    if (safeSpreadIndex > 0) {
      triggerFlip('prev');
      setDesktopSpreadIndex((i) => Math.max(i - 1, 0));
    }
  }, [safeSpreadIndex, triggerFlip]);

  const goMobileNext = useCallback(() => {
    if (safeMobileIndex < pages.length - 1) {
      triggerFlip('next');
      setMobilePageIndex((i) => Math.min(i + 1, pages.length - 1));
    }
  }, [safeMobileIndex, pages.length, triggerFlip]);

  const goMobilePrev = useCallback(() => {
    if (safeMobileIndex > 0) {
      triggerFlip('prev');
      setMobilePageIndex((i) => Math.max(i - 1, 0));
    }
  }, [safeMobileIndex, triggerFlip]);

  const jumpToPageIndex = useCallback(
    (pageIndex: number) => {
      const targetMobile = Math.max(0, Math.min(pageIndex, pages.length - 1));
      const targetPageId = pages[targetMobile]?.id;

      // Update mobile index
      setMobilePageIndex(targetMobile);

      // Find corresponding desktop spread
      if (targetPageId) {
        const spreadIdx = desktopSpreads.findIndex(
          (s) => s.left?.id === targetPageId || s.right?.id === targetPageId
        );
        if (spreadIdx !== -1) {
          triggerFlip(spreadIdx >= safeSpreadIndex ? 'next' : 'prev');
          setDesktopSpreadIndex(spreadIdx);
        }
      }
      setTocDrawerOpen(false);
    },
    [pages, desktopSpreads, safeSpreadIndex, triggerFlip]
  );

  // Keyboard navigation (Left / Right arrows when modal is closed and not typing in input)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeProduct || tocDrawerOpen) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      const isDesktop = window.innerWidth >= 768;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (isDesktop) goDesktopNext();
        else goMobileNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (isDesktop) goDesktopPrev();
        else goMobilePrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProduct, tocDrawerOpen, goDesktopNext, goDesktopPrev, goMobileNext, goMobilePrev]);

  const handleTouchStart = (e: React.TouchEvent) => {
    const tTouch = e.touches[0];
    touchStartRef.current = { x: tTouch.clientX, y: tTouch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;
    const tTouch = e.changedTouches[0];
    const dx = tTouch.clientX - touchStartRef.current.x;
    const dy = tTouch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    // Trigger page flip only on deliberate horizontal swipe
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) goMobileNext();
      else goMobilePrev();
    }
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
  };

  const handleCategorySelect = (catId: CategoryId) => {
    setSelectedCategory(catId);
    setTocDrawerOpen(false);
  };

  // Label for current desktop page spread
  const desktopPageLabel = useMemo(() => {
    if (!currentSpread) return '';
    const l = currentSpread.left?.pageNumber;
    const r = currentSpread.right?.pageNumber;
    if (l && r) return `${t.pagePrefix} ${l}–${r} / ${pages.length}`;
    if (r) return `${t.pagePrefix} ${r} / ${pages.length}`;
    if (l) return `${t.pagePrefix} ${l} / ${pages.length}`;
    return '';
  }, [currentSpread, pages.length, t.pagePrefix]);

  const desktopProgress =
    desktopSpreads.length > 1 ? (safeSpreadIndex / (desktopSpreads.length - 1)) * 100 : 100;
  const mobileProgress = pages.length > 1 ? (safeMobileIndex / (pages.length - 1)) * 100 : 100;

  return (
    <div className="h-[100dvh] w-full flex flex-col bg-[#E8ECF1] text-[#0F172A] overflow-hidden">
      {/* 1. Compact Corporate Top Bar */}
      <header className="shrink-0 bg-white border-b border-[#DDE3EA] z-30">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 h-12 sm:h-14 flex items-center justify-between gap-2 sm:gap-5">
          {/* Brand Wordmark */}
          <button
            type="button"
            onClick={() => {
              clearFilters();
              jumpToPageIndex(0);
            }}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F08535] rounded-md px-1"
            title={t.backToStartTitle}
          >
            <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight leading-none">
              <span className="text-[#1D4F6E]">EURO</span>
              <span className="text-[#F08535]">BLAST</span>
            </span>
            <span className="hidden lg:inline text-xs font-medium text-[#64748B] border-l border-[#DDE3EA] pl-2.5">
              {t.brandBadge}
            </span>
          </button>

          {/* Search Bar */}
          <div className="flex-1 max-w-xl relative min-w-0">
            <Search
              aria-hidden="true"
              className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchAria}
              className="w-full h-9 sm:h-10 pl-9 pr-9 rounded-lg bg-[#F4F6F9] border border-[#DDE3EA] focus:bg-white focus:border-[#F08535] focus:outline-none text-xs sm:text-sm text-[#0F172A] placeholder:text-[#64748B] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={t.clearSearchAria}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-md flex items-center justify-center text-[#64748B] hover:text-[#0F172A] hover:bg-[#E2E8F0]/60 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Right Actions: TR/EN Language Switch, Contents & PDF */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div
              role="group"
              aria-label={t.langSwitchAria}
              className="inline-flex items-center p-0.5 rounded-lg bg-[#F1F5F9] border border-[#DDE3EA] h-9 sm:h-10 shrink-0"
            >
              <button
                type="button"
                onClick={() => setLanguage('tr')}
                aria-pressed={language === 'tr'}
                className={`px-2 sm:px-2.5 h-full rounded-md text-[11px] font-bold tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  language === 'tr'
                    ? 'bg-[#1D4F6E] text-white shadow-xs'
                    : 'text-[#475569] hover:text-[#1D4F6E]'
                }`}
              >
                TR
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                aria-pressed={language === 'en'}
                className={`px-2 sm:px-2.5 h-full rounded-md text-[11px] font-bold tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  language === 'en'
                    ? 'bg-[#1D4F6E] text-white shadow-xs'
                    : 'text-[#475569] hover:text-[#1D4F6E]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setTocDrawerOpen(true)}
              aria-label={t.contents}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 h-9 sm:h-10 rounded-lg border border-[#DDE3EA] bg-white hover:bg-[#F8FAFC] text-[#1D4F6E] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <List className="w-4 h-4 text-[#F08535]" />
              <span className="hidden sm:inline">{t.contents}</span>
            </button>

            <a
              href="/assets/aistudio/EUROBLAST-2026-50MB_b997e7ba.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 h-9 sm:h-10 rounded-lg bg-[#1D4F6E] hover:bg-[#143A52] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              title={t.pdfCatalogTitle}
            >
              <FileDown className="w-4 h-4 text-[#F08535]" />
              <span className="hidden sm:inline">{t.pdfCatalog}</span>
            </a>
          </div>
        </div>

        {/* 2. Category Filter Strip */}
        <div className="border-t border-[#F1F5F9] bg-[#FAFBFD]">
          <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-1.5 flex items-center justify-between gap-3">
            <div
              className="flex items-center gap-1 overflow-x-auto no-scrollbar"
              role="tablist"
              aria-label={t.categoriesAria}
            >
              {categories.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleCategorySelect(cat.id)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#1D4F6E] text-white shadow-xs'
                        : 'text-[#475569] hover:text-[#1D4F6E] hover:bg-white'
                    }`}
                  >
                    {cat.shortLabel}
                  </button>
                );
              })}
            </div>

            {/* Live Match Summary when Filtering */}
            {isFiltered && (
              <div className="hidden md:flex items-center gap-2 text-xs text-[#475569] shrink-0">
                <span className="font-mono tabular-nums font-semibold text-[#1D4F6E]">
                  {filteredProducts.length} {t.productUnit}
                </span>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-1 text-[#F08535] hover:text-[#D96E1F] font-semibold cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{t.backToFullCatalog}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* 3. Main Flipbook Stage */}
      <main className="flex-1 min-h-0 relative flex flex-col items-center justify-center px-2 py-2 sm:px-4 lg:px-6 sm:py-4 overflow-hidden">
        {pages.length === 0 ? (
          /* Empty Filter / Search State */
          <div className="max-w-md w-full bg-white border border-[#DDE3EA] rounded-2xl p-6 sm:p-8 text-center shadow-sm">
            <div className="w-12 h-12 mx-auto rounded-xl bg-[#FEF4EC] text-[#F08535] flex items-center justify-center">
              <Search className="w-6 h-6" />
            </div>
            <h2 className="mt-4 font-display text-lg font-bold text-[#0F172A]">
              {t.noResultsTitle}
            </h2>
            <p className="mt-1.5 text-sm text-[#475569]">{t.noResultsBody(searchQuery)}</p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-[#F08535] hover:bg-[#D96E1F] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{t.showFullCatalog}</span>
            </button>
          </div>
        ) : (
          <>
            {/* Mobile Filter Banner (compact) */}
            {isFiltered && (
              <div className="md:hidden w-full max-w-md mb-1.5 px-2 flex items-center justify-between text-xs text-[#475569] shrink-0">
                <span className="font-mono tabular-nums">
                  <strong className="text-[#1D4F6E]">{filteredProducts.length}</strong> /{' '}
                  {CATALOG_PRODUCTS.length} {t.productUnit}
                </span>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-1 text-[#F08535] font-semibold"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{t.backToCatalogShort}</span>
                </button>
              </div>
            )}

            {/* DESKTOP 2-PAGE SPREAD FLIPBOOK (md and up) */}
            <div className="hidden md:flex items-center justify-center w-full h-full max-w-[1440px] min-h-0 gap-3 lg:gap-4 book-perspective">
              {/* Left Flip Arrow */}
              <button
                type="button"
                onClick={goDesktopPrev}
                disabled={safeSpreadIndex === 0}
                aria-label={t.prevPageAria}
                className="w-11 h-11 rounded-full bg-white border border-[#DDE3EA] shadow-sm flex items-center justify-center text-[#1D4F6E] hover:bg-[#1D4F6E] hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-all shrink-0 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Book Spread Container */}
              <div
                key={`spread-${flipKey}`}
                className={`relative h-full max-h-[820px] flex-1 min-w-0 flex items-center justify-center ${
                  flipDirection === 'next'
                    ? 'animate-flip-next'
                    : flipDirection === 'prev'
                    ? 'animate-flip-prev'
                    : ''
                }`}
              >
                {currentSpread && currentSpread.left === null && currentSpread.right !== null ? (
                  /* Single Front Cover Centered Presentation */
                  <div className="relative h-full aspect-[0.78/1] max-w-[620px] rounded-r-2xl rounded-l-md overflow-hidden shadow-[0_20px_50px_-15px_rgba(15,23,42,0.3)] border border-[#1D4F6E]/20">
                    {/* Realistic Left Binding Spine */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-[#0F2C3F] via-[#1D4F6E] to-transparent z-10 opacity-80"
                    />
                    <BookPageView
                      page={currentSpread.right}
                      side="single"
                      lang={language}
                      onSelectProduct={handleSelectProduct}
                      onJumpToPageIndex={jumpToPageIndex}
                      onNextPage={goDesktopNext}
                    />
                  </div>
                ) : currentSpread && currentSpread.left !== null && currentSpread.right === null ? (
                  /* Single Back Cover Centered Presentation */
                  <div className="relative h-full aspect-[0.78/1] max-w-[620px] rounded-l-2xl rounded-r-md overflow-hidden shadow-[0_20px_50px_-15px_rgba(15,23,42,0.3)] border border-[#1D4F6E]/20">
                    <BookPageView
                      page={currentSpread.left}
                      side="single"
                      lang={language}
                      onSelectProduct={handleSelectProduct}
                      onJumpToPageIndex={jumpToPageIndex}
                      onNextPage={goDesktopNext}
                    />
                  </div>
                ) : (
                  /* Open Two-Page Book Spread */
                  <div className="relative w-full h-full max-w-[1300px] grid grid-cols-2 rounded-2xl overflow-hidden shadow-[0_22px_55px_-16px_rgba(15,23,42,0.26)] border border-[#CBD5E1] bg-white">
                    {/* Left Page */}
                    <div className="relative h-full min-h-0 border-r border-[#E2E8F0]">
                      {currentSpread?.left ? (
                        <BookPageView
                          page={currentSpread.left}
                          side="left"
                          lang={language}
                          onSelectProduct={handleSelectProduct}
                          onJumpToPageIndex={jumpToPageIndex}
                          onNextPage={goDesktopNext}
                        />
                      ) : (
                        <div className="h-full w-full bg-[#F8FAFC]" />
                      )}
                    </div>

                    {/* Center Book Spine Shadow */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-6 bg-gradient-to-r from-transparent via-slate-900/10 to-transparent z-10"
                    />

                    {/* Right Page */}
                    <div className="relative h-full min-h-0">
                      {currentSpread?.right ? (
                        <BookPageView
                          page={currentSpread.right}
                          side="right"
                          lang={language}
                          onSelectProduct={handleSelectProduct}
                          onJumpToPageIndex={jumpToPageIndex}
                          onNextPage={goDesktopNext}
                        />
                      ) : (
                        <div className="h-full w-full bg-[#FAFBFD] flex flex-col items-center justify-center p-8 text-center">
                          <BookOpen className="w-8 h-8 text-[#1D4F6E]/30 mb-2" />
                          <p className="text-sm font-medium text-[#64748B]">{t.filteredEnd}</p>
                          <button
                            type="button"
                            onClick={clearFilters}
                            className="mt-3 text-xs font-semibold text-[#F08535] hover:underline cursor-pointer"
                          >
                            {t.viewFullCatalog}
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Animated Page-Turn Leaf Overlay */}
                    {flipDirection === 'next' && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-white via-white/95 to-slate-200/80 shadow-xl animate-leaf-next z-20"
                      />
                    )}
                    {flipDirection === 'prev' && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-white via-white/95 to-slate-200/80 shadow-xl animate-leaf-prev z-20"
                      />
                    )}
                  </div>
                )}
              </div>

              {/* Right Flip Arrow */}
              <button
                type="button"
                onClick={goDesktopNext}
                disabled={safeSpreadIndex >= desktopSpreads.length - 1}
                aria-label={t.nextPageAria}
                className="w-11 h-11 rounded-full bg-white border border-[#DDE3EA] shadow-sm flex items-center justify-center text-[#1D4F6E] hover:bg-[#1D4F6E] hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-all shrink-0 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* MOBILE SINGLE-PAGE TOUCH FLIPBOOK (< md) */}
            <div
              className="md:hidden w-full max-w-lg flex-1 min-h-0 flex flex-col book-perspective"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div
                key={`mobile-page-${flipKey}`}
                className={`relative w-full h-full rounded-xl overflow-hidden shadow-[0_12px_32px_-10px_rgba(15,23,42,0.22)] border border-[#CBD5E1] bg-white ${
                  flipDirection === 'next'
                    ? 'animate-flip-next'
                    : flipDirection === 'prev'
                    ? 'animate-flip-prev'
                    : ''
                }`}
              >
                {currentMobilePage && (
                  <BookPageView
                    page={currentMobilePage}
                    side="single"
                    lang={language}
                    onSelectProduct={handleSelectProduct}
                    onJumpToPageIndex={jumpToPageIndex}
                    onNextPage={goMobileNext}
                  />
                )}
              </div>
            </div>
          </>
        )}
      </main>

      {/* 4. Bottom Page Navigation & Progress Scrubber */}
      {pages.length > 0 && (
        <footer className="shrink-0 bg-white border-t border-[#DDE3EA] z-20">
          {/* Desktop Bottom Bar */}
          <div className="hidden md:flex max-w-[1440px] mx-auto px-6 h-12 items-center justify-between gap-6">
            <button
              type="button"
              onClick={goDesktopPrev}
              disabled={safeSpreadIndex === 0}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4F6E] hover:text-[#F08535] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer whitespace-nowrap"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{t.prevLeaf}</span>
            </button>

            <div className="flex-1 max-w-lg flex items-center gap-3">
              <span className="font-mono text-xs tabular-nums text-[#64748B] whitespace-nowrap">
                {desktopPageLabel}
              </span>
              <input
                type="range"
                min={0}
                max={Math.max(0, desktopSpreads.length - 1)}
                value={safeSpreadIndex}
                onChange={(e) => {
                  const nextIdx = Number(e.target.value);
                  triggerFlip(nextIdx >= safeSpreadIndex ? 'next' : 'prev');
                  setDesktopSpreadIndex(nextIdx);
                }}
                aria-label={t.scrubberAria}
                className="w-full h-1.5 rounded-full accent-[#F08535] bg-[#E2E8F0] cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #F08535 ${desktopProgress}%, #E2E8F0 ${desktopProgress}%)`,
                }}
              />
            </div>

            <button
              type="button"
              onClick={goDesktopNext}
              disabled={safeSpreadIndex >= desktopSpreads.length - 1}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4F6E] hover:text-[#F08535] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{t.nextLeaf}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Ergonomic Bottom Thumb Bar */}
          <div className="md:hidden px-3 h-11 flex items-center justify-between gap-2 pb-safe">
            <button
              type="button"
              onClick={goMobilePrev}
              disabled={safeMobileIndex === 0}
              aria-label={t.prevPageAria}
              className="min-w-[44px] min-h-[44px] px-3 rounded-lg flex items-center justify-center gap-1 text-xs font-semibold text-[#1D4F6E] active:bg-[#F1F5F9] disabled:opacity-30 disabled:pointer-events-none"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{t.prevShort}</span>
            </button>

            <button
              type="button"
              onClick={() => setTocDrawerOpen(true)}
              className="flex flex-col items-center justify-center min-w-[96px] min-h-[44px] px-2 rounded-lg active:bg-[#F1F5F9]"
            >
              <span className="font-mono text-xs font-semibold tabular-nums text-[#1D4F6E]">
                {safeMobileIndex + 1} / {pages.length}
              </span>
              <div className="w-16 h-1 bg-[#E2E8F0] rounded-full mt-1 overflow-hidden">
                <div
                  className="h-full bg-[#F08535] transition-all duration-200"
                  style={{ width: `${mobileProgress}%` }}
                />
              </div>
            </button>

            <button
              type="button"
              onClick={goMobileNext}
              disabled={safeMobileIndex >= pages.length - 1}
              aria-label={t.nextPageAria}
              className="min-w-[44px] min-h-[44px] px-3 rounded-lg flex items-center justify-center gap-1 text-xs font-semibold text-[#1D4F6E] active:bg-[#F1F5F9] disabled:opacity-30 disabled:pointer-events-none"
            >
              <span>{t.nextShort}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </footer>
      )}

      {/* 5. Table of Contents Quick-Jump Drawer */}
      {tocDrawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0F172A]/45 backdrop-blur-xs flex justify-end"
          onClick={() => setTocDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={t.tocDrawerAria}
        >
          <div
            className="w-full max-w-sm h-full bg-white shadow-2xl border-l border-[#DDE3EA] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 bg-[#1D4F6E] text-white flex items-center justify-between">
              <div>
                <div className="font-display font-bold text-base">{t.contents}</div>
                <div className="text-[11px] text-white/75">{t.tocDrawerSub}</div>
              </div>
              <button
                type="button"
                onClick={() => setTocDrawerOpen(false)}
                aria-label={t.closeTocAria}
                className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 divide-y divide-[#F1F5F9]">
              {!isFiltered && (
                <button
                  type="button"
                  onClick={() => jumpToPageIndex(0)}
                  className="w-full py-3 px-2 flex items-center justify-between text-left hover:bg-[#FEF4EC] rounded-lg transition-colors cursor-pointer"
                >
                  <span className="text-sm font-semibold text-[#1D4F6E]">{t.coverAndAbout}</span>
                  <span className="font-mono text-xs tabular-nums text-[#64748B]">
                    {t.pageAbbr}1–2
                  </span>
                </button>
              )}

              {categories
                .filter((c) => c.id !== 'all')
                .map((cat, idx) => {
                  const startPageIdx = categoryStartPages[cat.id as Exclude<CategoryId, 'all'>];
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        if (!isFiltered && typeof startPageIdx === 'number') {
                          jumpToPageIndex(startPageIdx);
                        } else {
                          handleCategorySelect(cat.id);
                        }
                      }}
                      className="w-full py-3 px-2 flex items-center justify-between gap-3 text-left hover:bg-[#FEF4EC] rounded-lg transition-colors cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[#0F172A] truncate">
                          <span className="font-mono text-xs text-[#F08535] mr-2">
                            {String(idx + 1).padStart(2, '0')}.
                          </span>
                          {cat.label}
                        </div>
                        <div className="text-xs text-[#64748B] truncate mt-0.5">
                          {cat.description}
                        </div>
                      </div>
                      <span className="font-mono text-xs tabular-nums text-[#1D4F6E] shrink-0">
                        {!isFiltered && typeof startPageIdx === 'number'
                          ? `${t.pageAbbr}${startPageIdx + 1}`
                          : cat.pdfRange}
                      </span>
                    </button>
                  );
                })}
            </div>
          </div>
        </div>
      )}

      {/* 6. Product Full Technical Specification Modal */}
      <ProductDetailModal
        product={activeProduct}
        lang={language}
        onClose={() => setActiveProductId(null)}
      />
    </div>
  );
}
