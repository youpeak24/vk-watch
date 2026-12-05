import {
  getCatalogueCollectionBySlug,
  getCatalogueCollections,
  getCatalogueComparison,
  getCatalogueJournal,
  getCatalogueJournalBySlug,
  getCatalogueProductBySlug,
  queryCatalogueProducts,
  scoreWatchFinder,
} from '../data/catalogueService';

function lookup(path: string, params: URLSearchParams, body?: string): unknown {
  const slugAfter = (prefix: string) => decodeURIComponent(path.slice(prefix.length));

  if (path === '/products') return queryCatalogueProducts(params);
  if (path === '/products/compare') return getCatalogueComparison(params.get('slugs') || '');
  if (path === '/products/finder') return scoreWatchFinder(body ? JSON.parse(body) : {});
  if (path.startsWith('/products/')) return getCatalogueProductBySlug(slugAfter('/products/'));
  if (path === '/collections') return getCatalogueCollections();
  if (path.startsWith('/collections/')) return getCatalogueCollectionBySlug(slugAfter('/collections/'));
  if (path === '/journal') return getCatalogueJournal();
  if (path.startsWith('/journal/')) return getCatalogueJournalBySlug(slugAfter('/journal/'));
  return null;
}

/** Reads from the bundled catalogue. The website has no server. */
export async function apiRequest<T = any>(endpoint: string, options: { body?: string; method?: string } = {}): Promise<T> {
  const [path, query = ''] = endpoint.split('?');
  const result = lookup(path, new URLSearchParams(query), options.body);
  if (result === null) throw new Error(`Not found: ${endpoint}`);
  return result as T;
}
