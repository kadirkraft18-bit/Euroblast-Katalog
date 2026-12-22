import { type CatalogProduct, type CategoryId } from '../data/catalogData';
import {
  getLocalizedCategories,
  getLocalizedProducts,
  UI_STRINGS,
  type Language,
} from '../data/catalogTranslations';

export type BookPage =
  | {
      id: string;
      type: 'cover';
      pageNumber: number;
    }
  | {
      id: string;
      type: 'about';
      pageNumber: number;
    }
  | {
      id: string;
      type: 'toc';
      pageNumber: number;
      categoryStartPages: Record<Exclude<CategoryId, 'all'>, number>;
    }
  | {
      id: string;
      type: 'products';
      pageNumber: number;
      sectionTitle: string;
      sectionCode: string;
      isSectionStart: boolean;
      products: CatalogProduct[];
    }
  | {
      id: string;
      type: 'back-cover';
      pageNumber: number;
    };

export interface BookSpread {
  index: number;
  left: BookPage | null;
  right: BookPage | null;
}

/**
 * Normalizes Turkish characters for tolerant search matching (e.g., i/İ/ı, o/ö, u/ü, s/ş, c/ç, g/ğ).
 */
export function normalizeTr(value: string): string {
  return value
    .toLocaleLowerCase('tr-TR')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .trim();
}

export function filterCatalogProducts(
  query: string,
  categoryId: CategoryId,
  lang: Language = 'tr'
): CatalogProduct[] {
  const q = normalizeTr(query);
  const products = getLocalizedProducts(lang);
  return products.filter((product) => {
    if (categoryId !== 'all' && product.categoryId !== categoryId) {
      return false;
    }
    if (!q) return true;
    const haystack = normalizeTr(
      [
        product.name,
        product.brand,
        product.code,
        product.description,
        ...product.specs,
        ...product.keywords,
        ...(product.variants?.map((v) => `${v.code} ${v.model} ${v.detail}`) ?? []),
      ].join(' ')
    );
    return q.split(/\s+/).every((token) => haystack.includes(token));
  });
}

/**
 * Builds the sequence of book pages.
 * In unfiltered "all" mode, includes Cover -> About -> TOC -> Categorized Product Pages -> Back Cover.
 * In filtered/search mode, paginates matching products directly into crisp flipbook pages (2 products/page).
 */
export function buildBookPages(
  filteredProducts: CatalogProduct[],
  isFiltered: boolean,
  lang: Language = 'tr'
): {
  pages: BookPage[];
  categoryStartPages: Record<Exclude<CategoryId, 'all'>, number>;
} {
  const categoryStartPages = {} as Record<Exclude<CategoryId, 'all'>, number>;
  const categories = getLocalizedCategories(lang);
  const strings = UI_STRINGS[lang];

  if (isFiltered) {
    const pages: BookPage[] = [];
    const perPage = 2;
    for (let i = 0; i < filteredProducts.length; i += perPage) {
      const slice = filteredProducts.slice(i, i + perPage);
      const firstCat = categories.find((c) => c.id === slice[0].categoryId);
      pages.push({
        id: `filtered-page-${pages.length + 1}`,
        type: 'products',
        pageNumber: pages.length + 1,
        sectionTitle: firstCat?.label ?? strings.searchResultsTitle,
        sectionCode: firstCat?.pdfRange ?? '',
        isSectionStart: i === 0,
        products: slice,
      });
    }
    return { pages, categoryStartPages };
  }

  const pages: BookPage[] = [];

  // Page 1: Front Cover
  pages.push({ id: 'cover', type: 'cover', pageNumber: 1 });
  // Page 2: About Euroblast
  pages.push({ id: 'about', type: 'about', pageNumber: 2 });
  // Page 3: Table of Contents (placeholder ref filled after building categories)
  const tocIndex = pages.length;
  pages.push({
    id: 'toc',
    type: 'toc',
    pageNumber: 3,
    categoryStartPages,
  });

  // Group products in natural catalog category order, 2 products per page
  const productCategories = categories.filter((c) => c.id !== 'all');
  for (const cat of productCategories) {
    const catProducts = filteredProducts.filter((p) => p.categoryId === cat.id);
    if (catProducts.length === 0) continue;

    const catKey = cat.id as Exclude<CategoryId, 'all'>;
    categoryStartPages[catKey] = pages.length; // 0-based page index

    for (let i = 0; i < catProducts.length; i += 2) {
      pages.push({
        id: `${cat.id}-p-${i / 2 + 1}`,
        type: 'products',
        pageNumber: pages.length + 1,
        sectionTitle: cat.label,
        sectionCode: cat.pdfRange,
        isSectionStart: i === 0,
        products: catProducts.slice(i, i + 2),
      });
    }
  }

  // Ensure an even spread count before back cover if needed, or put back cover cleanly on the left/right
  pages.push({
    id: 'back-cover',
    type: 'back-cover',
    pageNumber: pages.length + 1,
  });

  // Update TOC reference
  const tocPage = pages[tocIndex];
  if (tocPage && tocPage.type === 'toc') {
    tocPage.categoryStartPages = { ...categoryStartPages };
  }

  return { pages, categoryStartPages };
}

/**
 * Pairs pages into 2-page desktop spreads:
 * Spread 0: [null, Cover] (closed book cover on right) or [Cover, About]?
 * Actually, [null, Cover] or [Inside-Flap/Cover] -> let's pair:
 * Spread 0: [Cover (page 1), About (page 2)]? Wait: real books have Cover alone on right, OR Cover on left + About on right, OR Cover on Spread 0!
 * Putting [Cover, About] on Spread 0 avoids half-empty spread at start, OR putting [Cover] centered as Spread 0 and then [About, TOC] as Spread 1 feels just like a real magazine/catalog cover!
 * Let's pair Spread 0 as [Cover] (single cover presentation) -> Spread 1 as [About, TOC] -> Spread 2+ as [Page A, Page B] -> Final [Back Cover]!
 */
export function buildDesktopSpreads(pages: BookPage[], isFiltered: boolean): BookSpread[] {
  if (pages.length === 0) return [];

  if (isFiltered) {
    const spreads: BookSpread[] = [];
    for (let i = 0; i < pages.length; i += 2) {
      spreads.push({
        index: spreads.length,
        left: pages[i] ?? null,
        right: pages[i + 1] ?? null,
      });
    }
    return spreads;
  }

  const spreads: BookSpread[] = [];
  // Spread 0: Front Cover on right (with sleek corporate book cover feel)
  spreads.push({
    index: 0,
    left: null,
    right: pages[0],
  });

  // Middle spreads: pairs starting from index 1 up to before back-cover
  const lastIndex = pages.length - 1;
  for (let i = 1; i < lastIndex; i += 2) {
    const left = pages[i];
    const right = i + 1 < lastIndex ? pages[i + 1] : pages[lastIndex];
    spreads.push({
      index: spreads.length,
      left,
      right,
    });
    if (right === pages[lastIndex]) {
      return spreads;
    }
  }

  // If back-cover wasn't paired yet
  const lastPage = pages[lastIndex];
  const alreadyIncluded = spreads.some(
    (s) => s.left?.id === lastPage.id || s.right?.id === lastPage.id
  );
  if (!alreadyIncluded) {
    spreads.push({
      index: spreads.length,
      left: lastPage,
      right: null,
    });
  }

  return spreads;
}
