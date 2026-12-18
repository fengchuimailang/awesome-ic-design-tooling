import raw from './generated/catalog.json';

export type Pair = [string, string];
export type Locale = 'en' | 'zh';
export type Page = { locale: Locale; kind: 'home' | 'catalog' | 'direction' | 'resource' | 'tags' | 'tag' | 'missing'; id?: string };
export type Snapshot = {
  stars?: number; pushed_at?: string | null; fetched_at?: string;
  fetch_error?: string | null; archived?: boolean;
};
export type Resource = {
  id: string; name: string; title: string;
  direction: string; also_in: string[]; related: string[]; tags: string[]; types: string[];
  interfaces: string[]; license: string; access: string;
  summary: Pair; description: Pair; path: string;
  links: { label: string; kind: string; url: string }[];
  repositories: (Snapshot & { name: string })[];
};
export const catalog = raw as unknown as {
  schema_version: number; repository: string; revision: string; working_tree: boolean;
  taxonomy: Record<'directions' | 'tags' | 'types' | 'interfaces' | 'access', Record<string, Pair>>;
  resources: Resource[];
  flows: { digital: Pair; analog: Pair };
};
export const index = Object.fromEntries(catalog.resources.map(resource => [resource.id, resource]));
export const base = import.meta.env.BASE_URL;
export const local = (path = '') => base + path.replace(/^[/]+/, '');
export const route = (page: Page) => local(page.locale + '/' + (
  page.kind === 'home' ? '' :
  page.kind === 'resource' ? 'resources/' + page.id + '/' :
  page.kind === 'direction' ? 'directions/' + page.id + '/' :
  page.kind === 'tag' ? 'tags/' + page.id + '/' :
  page.kind + '/'
));
export const text = (locale: Locale, en: string, zh: string) => locale === 'zh' ? zh : en;
export const label = (pair: Pair, locale: Locale) => pair[locale === 'zh' ? 1 : 0];
export const repoLink = (suffix = '') => catalog.repository ? catalog.repository + suffix : '';
export const primaryRepo = (resource: Resource) => resource.repositories[0];

export function parsePage(path: string): Page {
  const parts = path.slice(base.length).split('/').filter(Boolean);
  const locale = parts[0] === 'zh' ? 'zh' : 'en';
  if (!parts.length || parts.length === 1 && ['en', 'zh'].includes(parts[0])) return { locale, kind: 'home' };
  if (!['en', 'zh'].includes(parts[0])) return { locale, kind: 'missing' };
  if (parts.length === 2 && ['catalog', 'tags'].includes(parts[1])) return { locale, kind: parts[1] as 'catalog' | 'tags' };
  if (parts.length === 3 && parts[1] === 'resources' && index[parts[2]]) return { locale, kind: 'resource', id: parts[2] };
  if (parts.length === 3 && parts[1] === 'directions' && catalog.taxonomy.directions[parts[2]]) return { locale, kind: 'direction', id: parts[2] };
  if (parts.length === 3 && parts[1] === 'tags' && catalog.taxonomy.tags[parts[2]]) return { locale, kind: 'tag', id: parts[2] };
  return { locale, kind: 'missing' };
}
