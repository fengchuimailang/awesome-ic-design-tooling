import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react';
import { ArrowRightIcon, LanguagesIcon, StarIcon, SearchIcon, FileCodeIcon, ActivityIcon, WrenchIcon, CircuitBoardIcon, LayersIcon, CpuIcon, BookOpenIcon, RadioIcon, NetworkIcon, BracesIcon } from 'lucide-react';
import { catalog, index, label, local, primaryRepo, repoLink, route, text, type Locale, type Page, type Resource } from './model';

const MarkdownContent = lazy(() => import('./MarkdownContent'));

const directionIcons: Record<string, typeof CpuIcon> = {
  'rtl-parsing': FileCodeIcon, 'hdl-languages': BracesIcon, 'simulation-verification': ActivityIcon, synthesis: WrenchIcon,
  'physical-design': CircuitBoardIcon, 'physical-verification': LayersIcon, 'pdk-data': CpuIcon,
  'reference-designs': BookOpenIcon, 'analog-rf': RadioIcon, 'agent-integration': NetworkIcon,
};

function GitHubIcon() {
  return <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>;
}

function External({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}

function TagChip({ tag, locale }: { tag: string; locale: Locale }) {
  return <a className="tag-chip" href={route({ locale, kind: 'tag', id: tag })}>{label(catalog.taxonomy.tags[tag], locale)}</a>;
}

function InterfaceBadges({ resource, locale }: { resource: Resource; locale: Locale }) {
  return <span className="badges">{resource.interfaces.map(i => <span className="badge" key={i}>{label(catalog.taxonomy.interfaces[i], locale)}</span>)}</span>;
}

function ResourceCard({ resource, locale }: { resource: Resource; locale: Locale }) {
  const repo = primaryRepo(resource);
  const l = (en: string, zh: string) => text(locale, en, zh);
  return <div className="resource-card">
    <div className="resource-card-top">
      <h3><a href={route({ locale, kind: 'resource', id: resource.id })}>{resource.name}</a></h3>
      {repo?.stars !== undefined && <span className="star-count" title="GitHub Stars"><StarIcon aria-hidden="true" />{repo.stars.toLocaleString(locale)}</span>}
    </div>
    <p className="resource-summary">{label(resource.summary, locale)}</p>
    <div className="resource-meta"><InterfaceBadges resource={resource} locale={locale} /><span className="license">{resource.license}</span></div>
    <div className="resource-tags">{resource.tags.map(tag => <TagChip key={tag} tag={tag} locale={locale} />)}</div>
    <p className="fine-print">{label(catalog.taxonomy.directions[resource.direction], locale)}
      {repo?.pushed_at ? ' · ' + l('Last push ', '最近推送 ') + repo.pushed_at.slice(0, 10) : ''}
      {repo?.archived ? ' · ' + l('Archived', '已归档') : ''}</p>
  </div>;
}

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return <section className="panel"><h2>{title}</h2>{children}</section>;
}

function Home({ locale }: { locale: Locale }) {
  const l = (en: string, zh: string) => text(locale, en, zh);
  const recent = [...catalog.resources]
    .filter(r => primaryRepo(r)?.pushed_at)
    .sort((a, b) => (primaryRepo(b)?.pushed_at || '').localeCompare(primaryRepo(a)?.pushed_at || ''))
    .slice(0, 6);
  return <>
    <section className="hero">
      <p className="eyebrow">{l('TOOLING FOR IC DESIGN AGENTS', 'IC 设计 AGENT 的工具地图')}</p>
      <h1>{l('Understand designs. Call tools.', '理解设计，调用工具。')}<br /><em>{l('Check results. Ship flows.', '检查结果，走通流程。')}</em></h1>
      <p>{l('Libraries, tools, PDKs and reference designs for building IC design agents, covering the full digital and analog flow. A resource does not need to use AI to belong here.', '面向 IC 设计 Agent 构建者的库、工具、PDK 与参考设计，覆盖数字与模拟全流程。资源本身无需使用 AI：关键是能否帮助 agent 理解设计、调用工具、检查结果或参考可运行实例。')}</p>
      <div className="hero-actions">
        <a className="button primary" href={route({ locale, kind: 'catalog' })}>{l('Explore resources', '探索资源库')}<ArrowRightIcon aria-hidden="true" /></a>
        <a className="button" href="#flows">{l('See the flows', '查看流程总览')}</a>
      </div>
      <div className="hero-stats">
        <span><strong>{catalog.resources.length}</strong><span>{l('Curated resources', '精选资源')}</span></span>
        <span><strong>{Object.keys(catalog.taxonomy.directions).length}</strong><span>{l('Flow directions', '流程方向')}</span></span>
        <span><strong>EN / 中</strong><span>{l('One shared catalog', '双语同步维护')}</span></span>
      </div>
    </section>
    <section id="flows">
      <div className="section-heading"><div><p className="eyebrow">{l('FLOW OVERVIEW', '流程总览')}</p><h2>{l('Two flows, one catalog', '两条流程，一份目录')}</h2></div></div>
      <div className="flow-grid">
        <div className="flow-block"><h3>{l('Digital flow', '数字流程')}</h3><pre>{label(catalog.flows.digital, locale)}</pre></div>
        <div className="flow-block"><h3>{l('Analog flow', '模拟流程')}</h3><pre>{label(catalog.flows.analog, locale)}</pre></div>
      </div>
    </section>
    <section>
      <div className="section-heading"><div><p className="eyebrow">{l('CHOOSE YOUR STAGE', '从流程阶段出发')}</p><h2>{l('Explore by direction', '按方向探索')}</h2></div>
        <a className="text-link" href={route({ locale, kind: 'catalog' })}>{l('View everything', '查看全部')}<ArrowRightIcon aria-hidden="true" /></a></div>
      <div className="direction-grid">{Object.entries(catalog.taxonomy.directions).map(([id, pair], i) => {
        const count = catalog.resources.filter(r => r.direction === id).length;
        const Icon = directionIcons[id] || CpuIcon;
        return <a href={route({ locale, kind: 'direction', id })} key={id}>
          <div className="direction-top"><span className="direction-number">{String(i + 1).padStart(2, '0')}</span><Icon aria-hidden="true" /></div>
          <h3>{label(pair, locale)}</h3>
          <span className="direction-bottom"><span>{count} {l('resources', '项资源')}</span><ArrowRightIcon aria-hidden="true" /></span>
        </a>;
      })}</div>
    </section>
    <section>
      <div className="section-heading"><div><p className="eyebrow">{l('RECENTLY ACTIVE', '近期活跃')}</p><h2>{l('Maintained projects', '仍在维护的项目')}</h2></div></div>
      <div className="resource-grid">{recent.map(resource => <ResourceCard key={resource.id} resource={resource} locale={locale} />)}</div>
      <p className="fine-print">{l('Ordering uses GitHub push snapshots; a push may touch any branch and does not establish quality.', '排序依据 GitHub 推送快照；推送可能涉及任一分支，不代表质量。')}</p>
    </section>
    <section className="contribute-banner">
      <div><p className="eyebrow">{l('BUILT IN THE OPEN', '公开维护')}</p><h2>{l('Know a resource we should include?', '有值得收录的资源？')}</h2>
        <p>{l('Suggest a tool, correct a detail, or share an experiment note.', '推荐一个工具、纠正一处信息，或分享一篇实验笔记。')}</p></div>
      {catalog.repository && <div className="contribution-actions">
        <External href={repoLink('/blob/HEAD/CONTRIBUTING.md')}><span className="button primary">{l('Contributing guide', '贡献指南')}</span></External>
        <External href={catalog.repository}><span className="button"><GitHubIcon />GitHub</span></External>
      </div>}
    </section>
  </>;
}

type Filters = { q: string; direction: string; tag: string; interface: string; access: string; sort: string };
const emptyFilters: Filters = { q: '', direction: '', tag: '', interface: '', access: '', sort: 'name' };

function filtersFromSearch(search: string): Filters {
  const params = new URLSearchParams(search);
  return {
    q: params.get('q') || '', direction: params.get('direction') || '', tag: params.get('tag') || '',
    interface: params.get('interface') || '', access: params.get('access') || '', sort: params.get('sort') || 'name',
  };
}

function matches(resource: Resource, filters: Filters, locale: Locale) {
  if (filters.direction && resource.direction !== filters.direction && !resource.also_in.includes(filters.direction)) return false;
  if (filters.tag && !resource.tags.includes(filters.tag)) return false;
  if (filters.interface && !resource.interfaces.includes(filters.interface)) return false;
  if (filters.access && resource.access !== filters.access) return false;
  if (filters.q) {
    const haystack = [resource.name, resource.title, resource.license, ...resource.summary, ...resource.tags].join(' ').toLowerCase();
    if (!filters.q.toLowerCase().split(/\s+/).every(word => haystack.includes(word))) return false;
  }
  return true;
}

function Listing({ page }: { page: Page }) {
  const { locale } = page;
  const l = (en: string, zh: string) => text(locale, en, zh);
  const fixedDirection = page.kind === 'direction' ? page.id! : '';
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  useEffect(() => {
    const update = () => setFilters({ ...filtersFromSearch(location.search), direction: fixedDirection });
    update();
    window.addEventListener('popstate', update);
    return () => window.removeEventListener('popstate', update);
  }, [fixedDirection]);
  function change(patch: Partial<Filters>) {
    const next = { ...filters, ...patch };
    setFilters(next);
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(next)) if (value && value !== 'name' && !(key === 'direction' && fixedDirection)) params.set(key, value);
    const query = params.toString();
    history.replaceState(null, '', location.pathname + (query ? '?' + query : ''));
    window.dispatchEvent(new Event('catalog-url-change'));
  }
  const shown = catalog.resources.filter(r => matches(r, { ...filters, direction: fixedDirection || filters.direction }, locale));
  shown.sort((a, b) => {
    if (filters.sort === 'stars') return (primaryRepo(b)?.stars ?? -1) - (primaryRepo(a)?.stars ?? -1);
    if (filters.sort === 'pushed') return (primaryRepo(b)?.pushed_at || '').localeCompare(primaryRepo(a)?.pushed_at || '');
    return a.name.toLowerCase().localeCompare(b.name.toLowerCase());
  });
  const heading = fixedDirection ? label(catalog.taxonomy.directions[fixedDirection], locale) : l('All resources', '全部资源');
  return <section className="listing">
    <div className="section-heading"><div><p className="eyebrow">{l('RESOURCE LIBRARY', '资源库')}</p><h1>{heading}</h1></div></div>
    <div className="listing-toolbar">
      <label className="search"><SearchIcon aria-hidden="true" /><input type="search" value={filters.q} placeholder={l('Search name, summary, tag, license…', '搜索名称、简介、标签、许可证…')} onChange={event => change({ q: event.target.value })} aria-label={l('Search resources', '搜索资源')} /></label>
      {!fixedDirection && <select value={filters.direction} onChange={event => change({ direction: event.target.value })} aria-label={l('Direction', '方向')}>
        <option value="">{l('All directions', '全部方向')}</option>
        {Object.entries(catalog.taxonomy.directions).map(([id, pair]) => <option key={id} value={id}>{label(pair, locale)}</option>)}
      </select>}
      <select value={filters.tag} onChange={event => change({ tag: event.target.value })} aria-label={l('Tag', '标签')}>
        <option value="">{l('All tags', '全部标签')}</option>
        {Object.entries(catalog.taxonomy.tags).map(([id, pair]) => <option key={id} value={id}>{label(pair, locale)}</option>)}
      </select>
      <select value={filters.interface} onChange={event => change({ interface: event.target.value })} aria-label={l('Interface', '接口')}>
        <option value="">{l('All interfaces', '全部接口')}</option>
        {Object.entries(catalog.taxonomy.interfaces).map(([id, pair]) => <option key={id} value={id}>{label(pair, locale)}</option>)}
      </select>
      <select value={filters.access} onChange={event => change({ access: event.target.value })} aria-label={l('Access', '访问条件')}>
        <option value="">{l('All access classes', '全部访问条件')}</option>
        {Object.entries(catalog.taxonomy.access).map(([id, pair]) => <option key={id} value={id}>{label(pair, locale)}</option>)}
      </select>
      <select value={filters.sort} onChange={event => change({ sort: event.target.value })} aria-label={l('Sort', '排序')}>
        <option value="name">{l('Sort: name', '排序：名称')}</option>
        <option value="stars">{l('Sort: stars', '排序：Stars')}</option>
        <option value="pushed">{l('Sort: last push', '排序：最近推送')}</option>
      </select>
    </div>
    <p className="fine-print">{shown.length} / {catalog.resources.length} {l('resources shown. Stars and push times are GitHub snapshots, not quality scores.', '项资源。Stars 与推送时间为 GitHub 快照，不作为质量评分。')}</p>
    {shown.length ? <div className="resource-grid">{shown.map(resource => <ResourceCard key={resource.id} resource={resource} locale={locale} />)}</div>
      : <div className="empty-state"><h2>{l('No matching resources', '没有匹配的资源')}</h2><p>{l('Try clearing filters or another keyword.', '试试清除筛选条件或换个关键词。')}</p></div>}
  </section>;
}

function Detail({ page }: { page: Page }) {
  const resource = index[page.id!];
  const { locale } = page;
  const l = (en: string, zh: string) => text(locale, en, zh);
  function markdownHref(href: string) {
    if (/^https?:/.test(href) || href.startsWith('#')) return href;
    const resolved = new URL(href, 'https://source.invalid/' + resource.path);
    const match = catalog.resources.find(record => '/' + record.path === resolved.pathname);
    return match ? route({ locale, kind: 'resource', id: match.id }) : repoLink('/blob/HEAD' + resolved.pathname + resolved.hash);
  }
  return <>
    <nav className="breadcrumb" aria-label={l('Breadcrumb', '当前位置')}>
      <a href={route({ locale, kind: 'catalog' })}>{l('Resources', '资源库')}</a><span>/</span>
      <a href={route({ locale, kind: 'direction', id: resource.direction })}>{label(catalog.taxonomy.directions[resource.direction], locale)}</a>
    </nav>
    <div className="detail-heading">
      <p className="eyebrow">{resource.types.map(type => label(catalog.taxonomy.types[type], locale)).join(' / ')}</p>
      <h1>{resource.name}</h1>
      {resource.title !== resource.name && <p className="original-title">{resource.title}</p>}
      <p className="lead">{label(resource.summary, locale)}</p>
      <div className="resource-tags">{resource.tags.map(tag => <TagChip key={tag} tag={tag} locale={locale} />)}</div>
    </div>
    <div className="detail-layout">
      <article className="prose">
        <Suspense fallback={<p>{label(resource.summary, locale)}</p>}>
          <MarkdownContent link={(href, children) => {
            const url = markdownHref(href);
            return /^https?:/.test(url) ? <External href={url}>{children}</External> : <a href={url}>{children}</a>;
          }}>{label(resource.description, locale)}</MarkdownContent>
        </Suspense>
        {resource.related.length > 0 && <section><h2>{l('Related resources', '相关资源')}</h2>
          <div className="related">{resource.related.map(id => <a key={id} href={route({ locale, kind: 'resource', id })}>{index[id].name} →</a>)}</div>
        </section>}
      </article>
      <aside className="detail-sidebar">
        <Panel title={l('Agent interface', 'Agent 接口')}>
          <dl className="facts">
            <dt>{l('Interfaces', '接口形态')}</dt><dd>{resource.interfaces.map(i => label(catalog.taxonomy.interfaces[i], locale)).join(' / ')}</dd>
            <dt>{l('License', '许可证')}</dt><dd>{resource.license}</dd>
            <dt>{l('Access', '访问条件')}</dt><dd>{label(catalog.taxonomy.access[resource.access], locale)}</dd>
            <dt>{l('Direction', '方向')}</dt><dd>{label(catalog.taxonomy.directions[resource.direction], locale)}</dd>
          </dl>
        </Panel>
        <Panel title={l('Primary sources', '原始来源')}>
          <div className="source-links">{resource.links.map(link => <External key={link.url + link.label} href={link.url}>{link.label}</External>)}</div>
        </Panel>
        <Panel title={l('Repository activity', '仓库动态')}>
          {resource.repositories.length ? resource.repositories.map(repo => <div className="repo-stat" key={repo.name}>
            <External href={'https://github.com/' + repo.name}>{repo.name}</External>
            <strong className="star-count"><StarIcon aria-hidden="true" />{repo.stars === undefined ? l('Unavailable', '暂无数据') : repo.stars.toLocaleString(locale)}</strong>
            <small>{l('Last push (UTC): ', '最近推送（UTC）：')}{repo.pushed_at || '—'}</small>
            <small>{l('Fetched (UTC): ', '采集（UTC）：')}{repo.fetched_at || '—'}</small>
            {repo.fetch_error && <small className="status">{l('Refresh failed; previous snapshot retained', '刷新失败，保留已有快照')}</small>}
            {repo.archived && <small>{l('Archived', '已归档')}</small>}
          </div>) : <p>{l('No related public repository recorded.', '暂未记录相关公开仓库。')}</p>}
          <p className="fine-print">{l('Snapshots reflect attention and maintenance activity, not tool quality.', '快照反映关注度与维护活跃度，不代表工具质量。')}</p>
        </Panel>
        {catalog.repository && <Panel title={l('Help improve this entry', '一起完善这条资源')}>
          <div className="source-links">
            <External href={repoLink('/edit/HEAD/' + resource.path)}>{l('Edit on GitHub', '在 GitHub 上编辑')}</External>
            <External href={repoLink('/issues/new?title=' + encodeURIComponent('Resource correction: ' + resource.name))}>{l('Report a correction', '反馈错误或补充')}</External>
          </div>
        </Panel>}
      </aside>
    </div>
  </>;
}

function TagsIndex({ locale }: { locale: Locale }) {
  const l = (en: string, zh: string) => text(locale, en, zh);
  const tags = Object.entries(catalog.taxonomy.tags)
    .map(([id, pair]) => ({ id, pair, count: catalog.resources.filter(r => r.tags.includes(id)).length }))
    .filter(tag => tag.count > 0);
  return <section>
    <div className="section-heading"><div><p className="eyebrow">{l('ALTERNATE ENTRY POINTS', '换个入口找资源')}</p><h1>{l('Tags', '标签索引')}</h1></div></div>
    <div className="tags-grid">{tags.map(tag => <a key={tag.id} href={route({ locale, kind: 'tag', id: tag.id })}>
      <span>{label(tag.pair, locale)}</span><strong>{tag.count}</strong></a>)}</div>
  </section>;
}

function TagPage({ page }: { page: Page }) {
  const { locale } = page;
  const l = (en: string, zh: string) => text(locale, en, zh);
  const shown = catalog.resources.filter(r => r.tags.includes(page.id!))
    .sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
  return <section>
    <div className="section-heading"><div><p className="eyebrow">{l('TAG', '标签')}</p><h1>{label(catalog.taxonomy.tags[page.id!], locale)}</h1></div>
      <a className="text-link" href={route({ locale, kind: 'tags' })}>{l('All tags', '全部标签')}<ArrowRightIcon aria-hidden="true" /></a></div>
    <div className="resource-grid">{shown.map(resource => <ResourceCard key={resource.id} resource={resource} locale={locale} />)}</div>
  </section>;
}

export default function App({ page }: { page: Page }) {
  const { locale } = page;
  const l = (en: string, zh: string) => text(locale, en, zh);
  const [query, setQuery] = useState('');
  useEffect(() => {
    const update = () => setQuery(location.search);
    update();
    window.addEventListener('catalog-url-change', update);
    window.addEventListener('popstate', update);
    return () => { window.removeEventListener('catalog-url-change', update); window.removeEventListener('popstate', update); };
  }, []);
  return <>
    <a className="skip-link" href="#main">{l('Skip to content', '跳转到正文')}</a>
    <header className="site-header">
      <a className="brand" href={route({ locale, kind: 'home' })}><img src={local('favicon.svg')} width="40" height="40" alt="" /><span>Awesome<br /><strong>IC Design Tooling</strong></span></a>
      <nav aria-label={l('Main navigation', '主导航')}>
        <a href={route({ locale, kind: 'catalog' })} aria-current={['catalog', 'direction'].includes(page.kind) ? 'page' : undefined}>{l('Resources', '资源库')}</a>
        <a href={route({ locale, kind: 'tags' })} aria-current={['tags', 'tag'].includes(page.kind) ? 'page' : undefined}>{l('Tags', '标签')}</a>
        {catalog.repository && <External href={repoLink('/blob/HEAD/notes/README.md')}>{l('Notes', '实验笔记')}</External>}
      </nav>
      <div className="header-actions">
        <a className="language-switch" href={route({ ...page, kind: page.kind === 'missing' ? 'home' : page.kind, locale: locale === 'en' ? 'zh' : 'en' }) + query} lang={locale === 'en' ? 'zh-CN' : 'en'}>
          <LanguagesIcon aria-hidden="true" />{locale === 'en' ? '简体中文' : 'English'}</a>
        {catalog.repository && <External href={catalog.repository}><span className="button"><GitHubIcon />GitHub</span></External>}
      </div>
    </header>
    <main id="main" className="page-shell">
      {page.kind === 'home' ? <Home locale={locale} /> :
        page.kind === 'catalog' || page.kind === 'direction' ? <Listing page={page} /> :
        page.kind === 'resource' ? <Detail page={page} /> :
        page.kind === 'tags' ? <TagsIndex locale={locale} /> :
        page.kind === 'tag' ? <TagPage page={page} /> :
        <div className="empty-state"><h1>404</h1><p>{l('This page could not be found.', '找不到这个页面。')}</p>
          <a className="button primary" href={route({ locale, kind: 'catalog' })}>{l('Back to the catalog', '返回资源库')}</a></div>}
    </main>
    <footer className="site-footer">
      <div><strong>Awesome IC Design Tooling</strong><p>{l('An open tooling catalog for IC design agent builders.', '为 IC 设计 Agent 构建者维护的开放工具目录。')}</p></div>
      <div><span>{l('Original content: MIT · Linked resources retain their own terms.', '原创内容采用 MIT；所链接资源保留各自条款。')}</span>
        <small>{l('Content revision: ', '内容版本：')}{catalog.revision.slice(0, 7) || 'local'}{catalog.working_tree ? l(' · local changes', ' · 含本地修改') : ''}</small>
        {catalog.repository && <External href={repoLink('/blob/HEAD/CONTRIBUTING.md')}>{l('Contributing guide', '贡献指南')}</External>}</div>
    </footer>
  </>;
}
