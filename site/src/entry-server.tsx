import { PassThrough } from 'node:stream';
import { renderToPipeableStream } from 'react-dom/server';
import App from './App';
import { catalog, label, route, text, type Page } from './model';

export const pages: Page[] = (['en', 'zh'] as const).flatMap(locale => [
  { locale, kind: 'home' as const }, { locale, kind: 'catalog' as const }, { locale, kind: 'tags' as const },
  ...Object.keys(catalog.taxonomy.directions).map(id => ({ locale, kind: 'direction' as const, id })),
  ...Object.keys(catalog.taxonomy.tags).filter(tag => catalog.resources.some(r => r.tags.includes(tag)))
    .map(id => ({ locale, kind: 'tag' as const, id })),
  ...catalog.resources.map(resource => ({ locale, kind: 'resource' as const, id: resource.id })),
]);
export { route };

export async function render(page: Page) {
  const resource = page.kind === 'resource' ? catalog.resources.find(resource => resource.id === page.id) : undefined;
  const title = resource?.name || (
    page.kind === 'direction' ? label(catalog.taxonomy.directions[page.id!], page.locale) :
    page.kind === 'tag' ? label(catalog.taxonomy.tags[page.id!], page.locale) :
    text(page.locale,
      page.kind === 'tags' ? 'Tags' : 'Tooling for IC design agents',
      page.kind === 'tags' ? '标签索引' : 'IC 设计 Agent 工具库'));
  const html = await new Promise<string>((resolve, reject) => {
    const output = new PassThrough();
    const chunks: Buffer[] = [];
    output.on('data', chunk => chunks.push(Buffer.from(chunk)));
    output.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    output.on('error', reject);
    const stream = renderToPipeableStream(<App page={page} />, {
      onAllReady() { stream.pipe(output); },
      onShellError: reject,
      onError: reject,
    });
  });
  return {
    html, path: route(page),
    title: title + ' · Awesome IC Design Tooling',
    description: resource ? label(resource.summary, page.locale) : text(page.locale,
      'Libraries, tools, PDKs and reference designs for building IC design agents, across the digital and analog flow.',
      '面向 IC 设计 Agent 构建者的库、工具、PDK 与参考设计，覆盖数字与模拟全流程。'),
  };
}
