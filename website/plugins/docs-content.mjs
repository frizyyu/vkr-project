import {execFileSync} from 'node:child_process';
import {existsSync, readFileSync, readdirSync} from 'node:fs';
import path from 'node:path';
import {visit} from 'unist-util-visit';

const text = (value) => ({type: 'text', value});
const link = (url, label) => ({type: 'link', url, children: [text(label)]});
const list = (items) => ({
  type: 'list',
  ordered: false,
  children: items.map(([url, label]) => ({
    type: 'listItem',
    children: [{type: 'paragraph', children: [link(url, label)]}],
  })),
});

export function docsContent({docsDir, root}) {
  return (tree, file) => {
    const source = file.path;
    if (!source) return;

    visit(tree, 'code', (node, index, parent) => {
      if (node.lang !== 'plantuml') return;
      const svg = execFileSync('java', [
        '-Djava.awt.headless=true', '-DPLANTUML_SECURITY_PROFILE=SANDBOX',
        '-jar', path.join(root, '.cache/plantuml.jar'), '-pipe', '-tsvg', '-charset', 'UTF-8',
      ], {input: node.value, maxBuffer: 8 * 1024 * 1024, timeout: 30000});
      parent.children[index] = {
        type: 'paragraph',
        children: [{
          type: 'image',
          url: `data:image/svg+xml;base64,${svg.toString('base64')}`,
          alt: 'Диаграмма PlantUML',
        }],
      };
    });

    visit(tree, ['link', 'image', 'definition'], ({url}) => {
      if (!url || /^(?:[a-z][a-z\d+.-]*:|\/|#)/i.test(url)) return;
      const target = decodeURIComponent(url.split(/[?#]/, 1)[0]);
      const relative = path.relative(docsDir, path.resolve(path.dirname(source), target));
      if (target.startsWith('@site/') || relative === '..' ||
          relative.startsWith('..' + path.sep) || path.isAbsolute(relative)) {
        throw new Error(`Documentation asset outside the source tree in ${source}: ${url}`);
      }
    });

    if (/^students[/\\][^/\\]+[/\\]index\.md$/.test(path.relative(docsDir, source))) {
      const directory = path.dirname(source);
      const reports = readdirSync(directory)
        .filter((name) => /^lab\d+$/.test(name) && existsSync(path.join(directory, name, 'report.md')))
        .sort((a, b) => Number(a.slice(3)) - Number(b.slice(3)));
      if (reports.length) {
        tree.children.push(list(reports.map((name) => [`${name}/report.md`, `Лабораторная №${name.slice(3)}`])));
      } else {
        tree.children.push({type: 'paragraph', children: [text('В этой версии сайта пока нет лабораторных работ.')]});
      }
    }

    if (path.relative(docsDir, source).split(path.sep).join('/') === 'students/index.md') {
      const directory = path.dirname(source);
      const students = readdirSync(directory, {withFileTypes: true})
        .filter((entry) => entry.isDirectory() && existsSync(path.join(directory, entry.name, 'index.md')))
        .map(({name}) => {
          const index = readFileSync(path.join(directory, name, 'index.md'), 'utf8');
          return [`${name}/index.md`, index.match(/^# (.+)$/m)?.[1]?.trim() || name];
        })
        .sort((a, b) => a[1].localeCompare(b[1], 'ru'));
      tree.children.push(list(students));
    }
  };
}
