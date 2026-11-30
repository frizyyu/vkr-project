import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {docsContent} from './plugins/docs-content.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const docsDir = path.resolve(root, process.env.DOCS_SOURCE_DIR || 'docs');
const pr = process.env.DOCS_PR_NUMBER || '';

if (pr && !/^[1-9]\d*$/.test(pr)) {
  throw new Error('Invalid PR number for documentation preview');
}

const baseUrl = `/vkr-project/${pr ? `!${pr}/` : ''}`;
const repository = 'https://github.com/frizyyu/vkr-project';

function labelLabs(items) {
  for (const item of items) {
    if (item.type !== 'category') continue;
    const lab = /^lab(\d+)$/i.exec(item.label);
    if (lab) item.label = `ЛР ${lab[1]}`;
    labelLabs(item.items);
  }
  return items;
}

export default {
  title: 'SMC · ВКР',
  url: 'https://frizyyu.github.io',
  baseUrl,
  trailingSlash: true,
  onBrokenLinks: 'throw',
  i18n: {defaultLocale: 'ru', locales: ['ru']},
  markdown: {
    format: 'md',
    mermaid: true,
    hooks: {onBrokenMarkdownLinks: 'throw', onBrokenMarkdownImages: 'throw'},
  },
  presets: [
    ['classic', {
      docs: {
        path: docsDir,
        routeBasePath: '/',
        include: ['**/*.md'],
        sidebarPath: './sidebars.mjs',
        beforeDefaultRemarkPlugins: [[docsContent, {docsDir, root}]],
        sidebarItemsGenerator: async ({defaultSidebarItemsGenerator, ...args}) =>
          labelLabs(await defaultSidebarItemsGenerator(args)),
      },
      blog: false,
      theme: {customCss: './src/css/custom.css'},
    }],
  ],
  themes: [
    '@docusaurus/theme-mermaid',
    ['@easyops-cn/docusaurus-search-local', {
      hashed: true,
      language: ['ru', 'en'],
      docsDir,
      docsRouteBasePath: '/',
      indexBlog: false,
    }],
  ],
  themeConfig: {
    colorMode: {respectPrefersColorScheme: true},
    navbar: {
      title: 'SMC · ВКР',
      items: [
        {to: '/students/', label: 'Студенты', position: 'left'},
        {to: '/diagrams/', label: 'Диаграммы', position: 'left'},
        {href: repository, label: 'GitHub', position: 'right'},
      ],
    },
    ...(pr && {
      announcementBar: {
        id: `pr-preview-${pr}`,
        content: `Превью документации · <a href="${repository}/pull/${pr}">PR #${pr} ↗</a>`,
        backgroundColor: '#fef08a',
        textColor: '#292014',
        isCloseable: false,
      },
    }),
  },
};
