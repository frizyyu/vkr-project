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

После публикации [основной сайт](https://frizyyu.github.io/vkr-project/) показывает дерево `main`. Pull request из ветки этого репозитория обновляет только свою папку. Например, [превью PR №5](https://frizyyu.github.io/vkr-project/!5/) показывает документацию с изменениями PR №5. При закрытии PR его папка удаляется. Ссылку также можно открыть из Summary соответствующего запуска **Publish MkDocs**.

Однократная настройка для владельца репозитория:

1. Добавьте секрет `MKDOCS_PUBLISH_TOKEN` в **Settings → Secrets and variables → Actions**. Используйте fine-grained токен владельца для этого репозитория с разрешением **Contents: Read and write**. GitHub Pages запускает публикацию при пуше от пользователя.
2. После слияния конфигурации в `main` запустите **Publish MkDocs** на `main` с пустым `pr_number`, чтобы создать ветку `gh-pages`.
3. В [Settings → Pages](https://github.com/frizyyu/vkr-project/settings/pages) выберите **Deploy from a branch → gh-pages → / (root)**.

Для уже открытого PR можно вручную запустить **Publish MkDocs** на `main` с нужным `pr_number`. С собственным доменом в Pages задайте переменную `MKDOCS_SITE_URL`, чтобы ссылки в Summary имели вид `https://docs.example.org/!5/`.

### Локальная сборка

Из корня репозитория в PowerShell:

```powershell
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements-docs.txt
.\.venv\Scripts\python.exe -m mkdocs serve
```

Откройте [127.0.0.1:8000](http://127.0.0.1:8000). В меню **Отчёты студентов** видны материалы из текущей ветки. MkDocs обновляет превью при изменении файлов.

Добавляйте отчёты в `docs/students/<студент>/<лабораторная>/`. Для отображаемого имени студента укажите `title` в файле `.pages` его папки. Ссылки и изображения проверяются командой `mkdocs build --strict`. В Linux и macOS путь к Python окружения — `.venv/bin/python`.

## Проект

**Тема:**

**Участники:**

**Проблема:**

**Ожидаемый результат:**
