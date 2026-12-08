import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {docsContent, labTitle} from './plugins/docs-content.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const docsDir = path.resolve(root, process.env.DOCS_SOURCE_DIR || 'docs');
const pr = process.env.DOCS_PR_NUMBER || '';

if (pr && !/^[1-9]\d*$/.test(pr)) {
  throw new Error('Invalid PR number for documentation preview');
}

const baseUrl = `/vkr-project/${pr ? `!${pr}/` : ''}`;
const repository = 'https://github.com/frizyyu/vkr-project';

function labelLabs(items) {
  return items.map((item) => {
    if (item.type !== 'category') return item;
    const lab = /^lab(\d+)$/i.exec(item.label);
    const children = labelLabs(item.items);
    if (!lab) return {...item, items: children};

    const label = labTitle(lab[1]);
    const [report] = children;
    if (children.length === 1 && report.type === 'doc' && report.id.endsWith('/report')) {
      return {...report, label};
    }
    return {...item, label, items: children};
  });
}

async function documentationSidebar({defaultSidebarItemsGenerator, ...args}) {
  const items = labelLabs(await defaultSidebarItemsGenerator(args));
  const team = items.find((item) => item.key === 'team');
  const additional = items.find((item) => item.key === 'additional');
  if (!team || !additional) return items;

  // Keep the existing review discoverable without listing its author on the team.
  const legacyProfile = 'students/aleksei-ignatev/index';
  const legacy = team.items.find((item) => item.id === legacyProfile || item.link?.id === legacyProfile);
  team.items = team.items.filter((item) => item !== legacy);
  if (legacy?.items?.length) additional.items.push(legacy);
  return items;
}

export default {
  title: 'CrispyTrade',
  url: 'https://frizyyu.github.io',
  baseUrl,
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
        sidebarItemsGenerator: documentationSidebar,
      },
      blog: false,
      theme: {customCss: './src/css/custom.css'},
    }],
    ['redocusaurus', {
      specs: [{
        spec: path.join(root, 'website/openapi/replay.yaml'),
        route: '/additional/openapi/',
      }],
    }],
  ],
  plugins: [
    () => ({
      name: 'redoc-server-debug',
      configureWebpack(_config, isServer) {
        // The Node entry of debug writes process.env.DEBUG at runtime.
        return isServer ? {externals: {debug: 'commonjs debug'}} : {};
      },
    }),
    ['@docusaurus/plugin-client-redirects', {
      redirects: [
        {from: '/students/', to: '/'},
        {from: '/diagrams/', to: '/additional/plugins'},
        {from: '/research/report/', to: '/additional/templates/lab2'},
        {from: '/design/report/', to: '/additional/templates/lab3'},
      ],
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
      title: 'CrispyTrade',
      items: [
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
