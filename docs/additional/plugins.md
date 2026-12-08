---
sidebar_position: 2
---

# Плагины

На страницах документации можно размещать диаграммы Mermaid и PlantUML. Справочник API формируется из спецификации OpenAPI. Диаграммы и справочник доступны на основном сайте и в превью PR.

## Mermaid

Используйте Mermaid для блок-схем, диаграмм последовательностей и моделей данных. Чтобы добавить диаграмму, вставьте её исходный текст в блок `mermaid`. Docusaurus отрисует диаграмму в браузере.

```mermaid
flowchart TD
    accTitle: Сбор и выдача рыночных данных
    prices["Котировки"] --> ingest["Проверка данных"]
    events["Экономические релизы"] --> ingest
    ingest --> archive[("История версий")]
    archive --> api["Live и Replay"]
```

## PlantUML

Используйте PlantUML для UML-диаграмм, например диаграмм последовательностей, классов и компонентов. В блоке `plantuml` поместите исходный текст между `@startuml` и `@enduml`. При сборке сайта PlantUML преобразует диаграмму в SVG.

```plantuml alt="Диаграмма запроса и получения исторического снимка"
@startuml
hide footbox
skinparam defaultFontName SansSerif
actor "Аналитик" as Analyst
participant "API Replay" as Replay
database "История версий" as Store

Analyst -> Replay : EURUSD, M15, позиция в истории
Replay -> Store : Версии к моменту t
Store --> Replay : Свечи, релизы и пропуски
Replay --> Analyst : Исторический снимок
@enduml
```

Чтобы диаграмму можно было посмотреть и в GitHub, приложите изображение и ссылку на исходный файл `.puml`.

## OpenAPI

Redocusaurus строит справочник из спецификации OpenAPI. В нём видны методы, параметры, коды ответа, схемы и примеры JSON. Учебный пример описывает запрос исторического снимка.

- [Открыть пример справочника](/additional/openapi/)
- [Посмотреть спецификацию в YAML](https://github.com/frizyyu/vkr-project/blob/main/website/openapi/replay.yaml)

Спецификации хранятся в `website/openapi/`. Чтобы добавить справочник, укажите путь к YAML или JSON и адрес страницы в секции `redocusaurus` файла `website/docusaurus.config.mjs`.
