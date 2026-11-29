# Архитектура

## Границы модулей

```text
app (маршруты и композиция)
  ├─ features (пользовательские сценарии)
  ├─ entities (типы и бизнес-правила)
  └─ shared (UI, форматирование, хранилище)
```

Зависимости направлены сверху вниз; `shared` не импортирует `entities` или
`features`, а UI не обращается к `localStorage` напрямую. Состояние и доступ к
хранилищу будут инкапсулированы в `shared/storage`.

## deslop-please

Проверено 29.11.2026 по официальному README: установка —
`cargo install deslop-please`, проверка TypeScript —
`deslop-please --lang ts`.

Rust stable и Visual Studio Build Tools с компонентами C++ установлены в
Windows-среде 29.11.2026. Инструмент не подменялся и проверки не отключались.
Воспроизводимая последовательность:

```powershell
cargo install deslop-please
deslop-please --lang ts
```

Последний запуск: `deslop-please 0.2.0`, `deslop-please --lang ts` — `ok`
(29.11.2026). Повторять после каждого крупного этапа и перед релизом.
