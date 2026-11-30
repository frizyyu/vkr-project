# Проектный семинар и ВКР

Репозиторий для материалов проекта в седьмом и восьмом семестрах. Каждый этап сдаётся через pull request (PR). Исправления добавляются в тот же PR; после принятия работы преподавателем семинара его объединяют с `main`.

## Начать работу

1. Создайте репозиторий через **Use this template → Create a new repository**. Выберите **Public**, не включайте **Include all branches**. Для общего проекта достаточно одного репозитория команды.
2. Укажите тему и участников проекта внизу этой страницы.
3. В таблице курса каждый студент указывает свой GitHub username, репозиторий и ссылку на PR при сдаче этапа.
4. Прочитайте [порядок сдачи](course/submission.md) и [задания со сроками](course/assignments.md).

Условия лабораторных хранятся на Google Диске. На GitHub — шаблоны отчётов и пояснения, куда загрузить результаты:

- **ЛР 2:** [условия](https://docs.google.com/document/d/1AUkfCrnECeBZ_7J4OcKBxSRCcol2ODT-/edit) · [папка и сдача](course/lab2.md) · [шаблон `docs/research/report.md`](docs/research/report.md).
- **ЛР 3:** [условия](https://docs.google.com/document/d/1eUcNd1wMwoVaSu-DSS-cVRgLJvTT6vza/edit) · [папка и сдача](course/lab3.md) · [шаблон `docs/design/report.md`](docs/design/report.md).

## Обратная связь по курсу

Замечания, проблемы, предложения и идеи по проектному семинару можно оставить в [форме обратной связи](https://forms.yandex.ru/u/6ac504a2068ff07b7d5477dd/). ФИО указывать необязательно — отзыв можно отправить анонимно. [Подробнее о форме](course/feedback.md).

## Формат и структура

**Предпочтительный формат лабораторных — Markdown (`.md`).** DOCX и PDF также допускаются. Презентации — PPTX или PDF. Требования к оформлению итогового отчёта указаны в заданиях курса.

| Папка | Материалы |
|---|---|
| [docs/research/](docs/research/) | Тема, источники, аналоги, цель и задачи |
| [docs/requirements/](docs/requirements/) | Техническое задание и требования |
| [docs/design/](docs/design/) | Модели, диаграммы и архитектура |
| [docs/implementation/](docs/implementation/) | Реализация, запуск и проверка результата |
| [docs/results/](docs/results/) | Итоговый отчёт, материалы ВКР и выбранного варианта восьмого семестра |
| [assets/](assets/) | Изображения и диаграммы |
| [src/](src/) | Исходный код |

Инструкции находятся в `course/`, ваши документы — в `docs/`. Структуру можно менять под проект; папки по номерам лабораторных не нужны.

## Превью документации

Документацию собирает Docusaurus. [Основной сайт](https://frizyyu.github.io/vkr-project/) показывает материалы `main`. У каждого открытого PR из этого репозитория свой адрес `/!номер/` и ссылка на PR в верхней плашке. При закрытии PR его папка удаляется.

Однократная настройка для владельца репозитория:

1. В **Settings → Environments** создайте `mkdocs-publish`. В **Deployment branches and tags** разрешите только ветку `main`.
2. Добавьте в это окружение секрет `MKDOCS_PUBLISH_TOKEN`. Значение — fine-grained токен владельца для этого репозитория. Для автоматического создания Pages нужны **Contents**, **Pages** и **Administration** с доступом **Read and write**.
3. Влейте конфигурацию в `main`. **Publish documentation** автоматически создаст `gh-pages`, подключит его к GitHub Pages и дождётся появления сайта.

Для уже открытого PR можно вручную запустить **Publish documentation** на `main` с нужным `pr_number`. После публикации ссылка появится в Summary запуска и в окружении `mkdocs-publish`.

### Локальная сборка

Нужны Node.js 24, Python 3.11+ и Java 21. Для некоторых типов диаграмм PlantUML также нужен Graphviz. Команды для PowerShell выполняются из корня репозитория.

```powershell
npm ci --prefix website
py .github/scripts/setup_plantuml.py
npm --prefix website run start
```

Откройте [localhost:3000/vkr-project/](http://localhost:3000/vkr-project/). Команда `npm --prefix website run build` собирает сайт и проверяет ссылки.

У студента есть папка `docs/students/<имя-фамилия>/`. В её `index.md` первая строка `# Имя Фамилия` задаёт заголовок, а `label` в `_category_.json` — имя в меню. Лабораторные размещаются в `lab2/report.md`, `lab3/report.md` и т. д. Сайт автоматически добавляет ссылки на них на страницу студента.

Диаграммы добавляются блоками `mermaid` и `plantuml`. Mermaid рисует схему в браузере после загрузки библиотеки. PlantUML строит SVG при сборке на компьютере или в Actions. [Примеры в Markdown](docs/diagrams.md).

## Проект

**Тема:**

**Участники:**

**Проблема:**

**Ожидаемый результат:**
