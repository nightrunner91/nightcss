# <p align="center">NightCSS</p>

<p align="center">
  <strong>Zero-build CSS-фундамент: слои, дизайн-токены, сброс, утилиты и layout-примитивы — без конфигурации, без JavaScript, без сборки.</strong>
</p>

<p align="center">
  <a href="README.md"><img src="https://flagcdn.com/w20/us.png" width="20"> English</a> | <strong><img src="https://flagcdn.com/w20/ru.png" width="20"> Русский</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Version-0.1.0-blue?style=for-the-badge" alt="Версия">
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="Лицензия">
  <img src="https://img.shields.io/badge/Node.js-%3E%3D18-6da55f?style=for-the-badge&logo=node.js" alt="Версия Node">
</p>

## Содержание

- [Обзор проекта](#обзор-проекта)
- [Возможности](#возможности)
- [Технологический стек](#технологический-стек)
- [Структура проекта](#структура-проекта)
- [Начало работы](#начало-работы)
  - [Требования](#требования)
  - [Установка](#установка)
  - [Быстрый старт](#быстрый-старт)
- [Использование](#использование)
- [Конфигурация](#конфигурация)
  - [Темизация](#темизация)
- [План развития](#план-развития)
- [Разработка](#разработка)
  - [Доступные скрипты](#доступные-скрипты)
  - [Запуск тестов](#запуск-тестов)
- [Участие в разработке](#участие-в-разработке)
- [Лицензия](#лицензия)

## Обзор проекта

NightCSS — это zero-build CSS-фундамент: каскадные слои, дизайн-токены, современный сброс, базовые стили, а в следующих релизах — утилиты и layout-примитивы. Он поставляется как обычный CSS: без файла конфигурации, без JavaScript и без шага сборки. Подключаете один файл и стилизуете страницу переменными `--nc-*` и классами.

NightCSS — это переосмысление и эволюция предыдущих проектов автора — [NightVue](https://github.com/nightrunner91/nightvue) и NightPack — под современные реалии веб-разработки. Старое SCSS-ядро с `@import`, `map-get`, `!important` повсюду и бутстраповской сеткой заменено на нативные `@layer`, `oklch()` и `color-mix()`, container queries и рантайм-темизацию.

Проект намеренно не соревнуется по количеству утилитарных классов. Его позиция — то сочетание, которое Tailwind и Open Props по отдельности не дают: ноль сборки, предсказуемые слои, семантические токены и layout-примитивы, и всё это без JavaScript.

> [!NOTE]
> NightCSS находится на стадии предрелиза (`0.1.0`). Текущая версия включает токены, сброс, базовые стили и темизацию. Утилиты и layout-примитивы в активной разработке.

## Возможности

- **Ноль сборки** — один `<link>` или `@import`; без бандлера, без цепочки PostCSS, без файла конфигурации.
- **Каскадные слои** — `@layer` даёт предсказуемую специфичность; ваш собственный CSS вне слоёв всегда побеждает, без `!important`.
- **Дизайн-токены** — custom properties `--nc-*` для цвета, типографики, отступов, радиусов, теней, движения и z-index.
- **Темизация в рантайме** — светлая/тёмная тема через `light-dark()` и `color-scheme`, с переопределением через `[data-theme]`.
- **Современный сброс и база** — сброс в духе Andy Bell плюс разумные стили элементов, форм и медиа.
- **Escape hatch для токенов** — каждая scale-утилита читает переменную `--nc-*` с фолбэком, поэтому произвольные значения работают без сборки.

## Технологический стек

| Технология | Назначение |
|---|---|
| [CSS](https://developer.mozilla.org/ru/docs/Web/CSS) | Сам продукт: токены, слои, сброс, база, утилиты |
| [Lightning CSS](https://lightningcss.dev/) | Минификация и автопрефиксы в скрипте сборки |
| [Node.js](https://nodejs.org/) | Инструменты сборки и тестов (рантайм-зависимостей нет) |

## Структура проекта

```text
nightcss/
├── src/
│   ├── index.css             # Точка входа: порядок слоёв + импорты модулей
│   ├── reset.css             # Современный сброс (в духе Andy Bell)
│   ├── tokens/               # Дизайн-токены (--nc-*)
│   │   ├── color.css
│   │   ├── type.css
│   │   ├── space.css
│   │   ├── radius.css
│   │   ├── shadow.css
│   │   ├── motion.css
│   │   ├── z.css
│   │   └── breakpoint.css
│   ├── base/                 # Базовые стили элементов
│   │   ├── elements.css
│   │   ├── forms.css
│   │   └── media.css
│   ├── themes/               # Опциональные переопределения [data-theme]
│   │   ├── light.css
│   │   └── dark.css
│   └── legacy/               # SCSS-ядро NightVue (только как референс)
├── scripts/
│   └── build.mjs             # Сборка Lightning CSS
├── tests/
│   ├── size.mjs              # Проверка бюджета размера
│   └── layer-order.mjs       # Проверка порядка слоёв и отсутствия !important
├── package.json
├── LICENSE
├── README.md
└── README.ru.md
```

## Начало работы

### Требования

- [Node.js](https://nodejs.org/) `>=18` (только для сборки — у NightCSS нет рантайм-зависимостей).

### Установка

```bash
git clone https://github.com/nightrunner91/nightcss.git
cd nightcss
npm install
```

### Быстрый старт

```bash
npm run build
```

Это запишет собранный CSS в `dist/`, включая полный бандл (`nightcss.css`) и минифицированные модули.

## Использование

Подключите собранный стиль к странице:

```html
<link rel="stylesheet" href="dist/nightcss.css">
```

Или установите из npm и импортируйте:

```bash
npm install nightcss
```

```css
@import "nightcss";
```

Отдельные модули тоже экспортируются:

```css
@import "nightcss/reset";
@import "nightcss/tokens";
@import "nightcss/base";
```

Это всё — NightCSS не требует ни JavaScript, ни настройки бандлера.

## Конфигурация

NightCSS настраивается исключительно через CSS custom properties. Переопределите любой токен на `:root`, чтобы сменить тему фундамента в рантайме:

```css
:root {
  --nc-accent: oklch(45% 0.2 280);
  --nc-radius-md: 0.75rem;
  --nc-space-4: 1.25rem;
}
```

| Группа | Токены |
|---|---|
| Цвет | `--nc-accent`, `--nc-accent-contrast`, `--nc-surface`, `--nc-surface-raised`, `--nc-text`, `--nc-text-muted`, `--nc-border`, `--nc-ring` |
| Типографика | `--nc-font-sans`, `--nc-font-mono`, `--nc-text-xs`…`--nc-text-4xl`, `--nc-leading-*`, `--nc-tracking-*`, `--nc-weight-*` |
| Отступы | `--nc-space-0`…`--nc-space-24` (шаг 4px) |
| Радиусы | `--nc-radius-none`, `--nc-radius-sm`, `--nc-radius-md`, `--nc-radius-lg`, `--nc-radius-xl`, `--nc-radius-full` |
| Тени | `--nc-shadow-xs`, `--nc-shadow-sm`, `--nc-shadow-md`, `--nc-shadow-lg` |
| Движение | `--nc-duration-fast`, `--nc-duration-base`, `--nc-duration-slow`, `--nc-ease-standard`, `--nc-ease-emphasized` |
| Z-index | `--nc-z-base`, `--nc-z-dropdown`, `--nc-z-sticky`, `--nc-z-overlay`, `--nc-z-modal`, `--nc-z-toast` |

### Темизация

Тема автоматически следует за `color-scheme` операционной системы через `light-dark()`. Чтобы принудительно задать тему, установите атрибут `data-theme` и импортируйте соответствующее переопределение:

```html
<html data-theme="dark">
```

```css
@import "nightcss/themes/dark";
```

## План развития

- **`0.1.0` (текущая)** — токены, сброс, базовые стили, темизация.
- **Далее** — утилитарные классы (отступы, размеры, типографика, цвет, display) и layout-примитивы (`stack`, `cluster`, `sidebar`, `switcher`, `cover`, `frame`).
- **Позже** — сайт документации, гайды по нативным паттернам (`<dialog>`, `popover`, `<details>`, `:has()`) и заморозка API в `1.0.0`.

## Разработка

### Доступные скрипты

| Команда | Описание |
|---|---|
| `npm run build` | Собрать и минифицировать CSS в `dist/` |
| `npm test` | Запустить тесты размера и порядка слоёв |
| `npm run test:size` | Проверить бюджет размера в gzip |
| `npm run test:layers` | Проверить порядок слоёв и отсутствие `!important` |

### Запуск тестов

```bash
npm test
```

Набор проверяет, что ядро остаётся в пределах 8 KB gzip, а порядок слоёв и гарантия отсутствия `!important` соблюдаются в собранном выводе.

## Участие в разработке

Мы приветствуем вклад в развитие проекта. Пожалуйста, сначала откройте issue, чтобы обсудить желаемые изменения.

1. Сделайте форк проекта.
2. Создайте ветку для новой функции.
3. Зафиксируйте изменения.
4. Отправьте изменения в ветку.
5. Откройте pull request.

## Лицензия

Этот проект распространяется под лицензией [MIT](LICENSE).

---

<p align="center">
  Сделано с ❤ <a href="https://t.me/nightrunner91">nightrunner91</a>
</p>
