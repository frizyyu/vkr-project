---
sidebar_position: 3
---

# Диаграммы

Диаграммы добавляются в Markdown блоками `mermaid` и `plantuml`. Ниже одна схема загрузки данных и один сценарий Replay.

## Mermaid · подготовка данных

```mermaid
flowchart TD
    accTitle: Сбор и выдача рыночных данных
    prices["Котировки"] --> ingest["Проверка данных"]
    events["Экономические релизы"] --> ingest
    ingest --> archive[("История версий")]
    archive --> api["Live и Replay"]
```

## PlantUML · запрос Replay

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

PlantUML строит SVG при сборке, Mermaid рисует схему в браузере. Для просмотра PlantUML прямо на GitHub можно приложить изображение и ссылку на исходник.
