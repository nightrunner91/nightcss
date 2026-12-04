<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/public/brand/lockup-horizontal-dark.svg">
    <img src="docs/public/brand/lockup-horizontal.svg" alt="NightCSS" width="260">
  </picture>
</h1>

<p align="center">
  <strong>CSS-фундамент для страниц, которые собирают агенты.</strong>
</p>

<p align="center">
  <a href="README.md"><img src="https://flagcdn.com/w20/us.png" width="20"> English</a> | <strong><img src="https://flagcdn.com/w20/ru.png" width="20"> Русский</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Version-2.0.0-blue?style=for-the-badge" alt="Версия">
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="Лицензия">
  <img src="https://img.shields.io/badge/Node.js-%3E%3D18-6da55f?style=for-the-badge&logo=node.js" alt="Версия Node">
</p>

<p align="center">
  <a href="https://nightcss.vercel.app/"><strong>Documentation</strong></a> ·
  <a href="https://nightcss.vercel.app/ru/">Документация на русском</a>
</p>

## Содержание

- [Обзор проекта](#обзор-проекта)
- [Для AI-агентов](#для-ai-агентов)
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
- [Наследие](#наследие)
- [Разработка](#разработка)
  - [Доступные скрипты](#доступные-скрипты)
  - [Запуск тестов](#запуск-тестов)
  - [Релизы](#релизы)
- [История изменений](#история-изменений)
- [Участие в разработке](#участие-в-разработке)
- [Лицензия](#лицензия)

## Обзор проекта

NightCSS — это подключаемый CSS-фундамент. Подключаете один стиль — и страница получает современный сброс, разумные стили заголовков, форм и медиа, а также полный набор дизайн-токенов `--nc-*` для цвета, типографики, отступов и тёмной темы. Это обычный CSS на `@layer` и custom properties: тема меняется переопределением переменных, а ваш собственный CSS вне слоёв всегда побеждает.

Он занимает место между голым сбросом и полноценным фреймворком — больше, чем сброс (есть токены и темизация), и меньше, чем Bootstrap (нет компонентов и JavaScript).

> [!NOTE]
> `2.0.0` делает дефолтный бандл лёгким: ядро плюс базовые утилиты, а варианты для брейкпоинтов и модули семейств — отдельными импортами. Имена классов, токены `--nc-*`, имена слоёв и экспорты пакета остаются замороженным публичным API: переименование или удаление — это мажорный релиз. API проверяется в CI по `tests/api-snapshot.json`.

## Для AI-агентов

NightCSS рассчитан на то, что стили пишет агент, а человек их ревьюит. Он даёт
агенту небольшой словарь — токены, layout-примитивы, утилиты — и контракт,
который объясняет, когда пора остановиться. `nightcss-check` превращает контракт
в шаг сборки: читает CSS и собранный HTML, показывает ошибки и предупреждения и
валит CI, если вывод грязный.

- **Skill** — [`agent/SKILL.md`](agent/SKILL.md) для агентов с поддержкой Agent Skills.
- **Контракт** — [`agent/contract.md`](agent/contract.md): десять правил и порядок свойств.
- **Сниппет для `AGENTS.md`** — [`agent/AGENTS.md`](agent/AGENTS.md) для агентов без skills.
- **Индекс для обнаружения** — [`llms.txt`](llms.txt).
- **Проверка** — `npm install -D nightcss-check`, затем `npx nightcss-check`.

Коротко: семантический HTML, токены `--nc-*`, layout-примитивы вместо
самодельного flex/grid, без `!important` и утилитарной каши, и проверка перед
завершением. Полное руководство —
[nightcss.vercel.app/getting-started](https://nightcss.vercel.app/ru/getting-started/#agents).

## Возможности

- **Ноль сборки** — один `<link>` или `@import`; без бандлера, без цепочки PostCSS, без файла конфигурации.
- **Каскадные слои** — `@layer` даёт предсказуемую специфичность; ваш собственный CSS вне слоёв всегда побеждает, без `!important`.
- **Дизайн-токены** — custom properties `--nc-*` для цвета, типографики, отступов, радиусов, теней, движения и z-index.
- **Темизация в рантайме** — светлая/тёмная тема через `light-dark()` и `color-scheme`, с переопределением через `[data-theme]`.
- **Современный сброс и база** — сброс в духе Andy Bell плюс разумные стили элементов, форм и медиа.
- **Escape hatch для токенов** — каждая scale-утилита читает переменную `--nc-*` с фолбэком, поэтому произвольные значения работают без сборки.
- **Утилитарные классы** — display, flex, сетка, отступы, размеры, типографика, цвет, градиенты, границы, радиус, тени, прозрачность, повороты, движение и z-index. Каждое семейство читает токен `--nc-*`, принимает инлайн-knob, а сгенерированные семейства поставляют варианты для брейкпоинтов.
- **Layout-примитивы** — `container`, `grid`, `stack`, `cluster`, `sidebar`, `switcher`, `cover` и `frame`, реализованные через `gap`, `flex-wrap` и `min()`/`clamp()` вместо медиа-запросов.
- **Документация** — двуязычный справочник классов по раскладке, типографике, цвету, поверхностям и движению, с живыми примерами и готовой разметкой.
- **Агентский слой** — устанавливаемый skill, контракт из десяти правил, сниппет для `AGENTS.md`, `llms.txt` и `nightcss-check` для CSS и собранного HTML.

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
│   ├── layout/               # Layout-примитивы
│   │   ├── container.css
│   │   ├── grid.css
│   │   ├── stack.css
│   │   ├── cluster.css
│   │   ├── sidebar.css
│   │   ├── switcher.css
│   │   ├── cover.css
│   │   └── frame.css
│   ├── utilities/            # Утилитарные классы
│   │   ├── display.css
│   │   ├── flex.css
│   │   ├── spacing.css
│   │   ├── sizing.css
│   │   ├── typography.css
│   │   ├── color.css
│   │   ├── border.css
│   │   ├── shadow.css
│   │   ├── position.css
│   │   ├── overflow.css
│   │   ├── interaction.css
│   │   └── a11y.css
│   ├── themes/               # Опциональные переопределения [data-theme]
│   │   ├── light.css
│   │   └── dark.css
│   └── legacy/               # SCSS-ядро NightVue (только как референс)
├── scripts/
│   └── build.mjs             # Сборка Lightning CSS
├── tests/
│   ├── size.mjs              # Проверка бюджета размера
│   ├── layer-order.mjs       # Проверка порядка слоёв и отсутствия !important
│   ├── scss.mjs              # Проверки Sass-сабпака
│   ├── api.mjs               # Проверка замороженного API классов и токенов
│   ├── api-snapshot.json     # Снимок публичного API 1.0.0
│   ├── docs.mjs              # axe + Playwright-гейт документации
│   └── fixtures/             # Fixture-страницы для checker
├── agent/                    # Skill, контракт, сниппет AGENTS.md
├── packages/
│   └── nightcss-check/       # Dev-only CLI для проверки
├── .changeset/               # Очередь релизных заметок
├── docs/                     # Astro Starlight: документация и лендинг
├── llms.txt                  # Индекс для обнаружения агентами
├── package.json
├── LICENSE
├── CHANGELOG.md
├── CONTRIBUTING.md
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

Это запишет собранный CSS в `dist/`, включая лёгкий дефолтный бандл (`nightcss.css`), полный бандл (`nightcss.full.css`) и модули утилит по семействам.

## Использование

Есть четыре варианта. Дефолт лёгкий, классы для брейкпоинтов подключаются
отдельно.

| Что нужно | Импорт |
| --- | --- |
| Дефолт (13,0 КБ gzip) | `nightcss` |
| Дефолт плюс классы для брейкпоинтов | `nightcss`, затем `nightcss/utilities/responsive` |
| Всё в одном файле (23,1 КБ gzip) | `nightcss/full` |
| Фундамент без утилит | `nightcss/core` |

С CDN, с фиксацией мажорной версии:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/nightcss@2/dist/nightcss.min.css">
```

Эта ссылка — лёгкий дефолт. Классам для брейкпоинтов нужен responsive-файл после
неё:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/nightcss@2/dist/nightcss.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/nightcss@2/dist/utilities.responsive.min.css">
```

Порядок важен: у `.p-md-4` и `.p-4` одинаковая специфичность. Если класс вроде
`p-md-4` или `d-lg-none` ничего не делает — не подключён responsive-файл.

Или подключите собранный стиль из локальной сборки:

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

Дефолтный импорт лёгкий: ядро плюс базовые утилиты. Варианты для брейкпоинтов
(`p-md-4`, `d-lg-none`, …) поставляются отдельно:

```css
@import "nightcss";
@import "nightcss/utilities/responsive";
```

Или возьмите полный бандл — тот самый файл «всё сразу» до 2.0:

```css
@import "nightcss/full";
```

Отдельные модули тоже экспортируются:

```css
@import "nightcss/core";                  /* без утилит */
@import "nightcss/reset";
@import "nightcss/tokens";
@import "nightcss/base";
@import "nightcss/layout";
@import "nightcss/utilities";             /* базовые утилиты */
@import "nightcss/utilities/responsive";  /* брейкпоинты */
@import "nightcss/utilities/full";        /* база + брейкпоинты */
```

Утилиты по семействам доступны как `nightcss/utilities/<family>`, с
`<family>/responsive` для вариантов брейкпоинтов:

```css
@import "nightcss/core";
@import "nightcss/utilities/spacing";
@import "nightcss/utilities/spacing/responsive";
```

### Sass-сабпак

NightCSS также поставляет опциональный Sass-сабпак (`nightcss/scss`) для проектов на SCSS: карты токенов, функции-аксессоры `var(--nc-*)`, цветовые хелперы на `color-mix(in oklch)` и несколько небольших миксинов — всё на современной модульной системе (`@use`/`@forward`, `sass:map`, без `!important`, без `@import`).

```scss
@use "nightcss/scss" as nc;

.card {
  padding: nc.nc-space(4);
  border-radius: nc.nc-radius("md");
  box-shadow: nc.nc-shadow("md");
  color: nc.nc-color("text");
  background: nc.nc-tint(nc.nc-color("accent"), 92%);
}
```

Функции используют те же шкалы, что и утилитные классы: `nc.nc-space(4)` и `p-4` ведут к `--nc-space-4`, а обычный CSS может брать токен напрямую.

Карты токенов тоже реэкспортируются для доступа на этапе компиляции: `map.get(nc.$nc-space, 4)` → `1rem`.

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

### Escape hatch

Каждая scale-утилита читает короткую custom property с фолбэком на токен, поэтому произвольные значения работают инлайн, без сборки:

```html
<div class="p-4" style="--p: 37px">
  <div class="w-4" style="--w: 12rem"></div>
</div>
```

| Семейство | Переменная |
|---|---|
| Отступы (`p-*`, `px-*`, `py-*`) | `--p` |
| Внешние отступы (`m-*`, `mx-*`, `my-*`) | `--m` |
| Промежутки (`gap-*`) | `--gap` |
| Вертикальный ритм (`space-y-*`) | `--space-y` |
| Ширина / высота (`w-*`, `h-*`) | `--w`, `--h` |
| Min/max размеры | `--min-w`, `--max-w`, `--min-h` |
| Радиус скругления (`rounded-*`) | `--radius` |
| Размер шрифта (`text-*`) | `--text-size` |
| Тень (`shadow-*`) | `--shadow` |

### Темизация

Тема автоматически следует за `color-scheme` операционной системы через `light-dark()`. Чтобы принудительно задать тему, установите атрибут `data-theme` и импортируйте соответствующее переопределение:

```html
<html data-theme="dark">
```

```css
@import "nightcss/themes/dark";
```

## План развития

- **`2.0.0` (текущая)** — лёгкий дефолт: ядро плюс базовые утилиты, варианты для брейкпоинтов и модули семейств отдельными импортами, а бандл «всё сразу» до 2.0 сохранён как `nightcss/full`.
- **`1.0.0`** — первый стабильный релиз: токены, сброс, базовые стили, темизация, утилиты, layout-примитивы, Sass-сабпак и двуязычный сайт документации. API классов и токенов заморожен.
- **Далее** — работа над распространением: каталоги, CDN-каталоги и статьи о подходе без сборки. Дополнения выходят минорными релизами; любое переименование или удаление — мажорный релиз.

## Наследие

NightCSS — переосмысление предыдущих проектов автора под современный CSS. Он сохраняет то, что стоило сохранить — шкалу отступов с шагом 4px, сгенерированные семейства утилит, шкалы типографики и теней, — и модернизирует реализацию: `@layer` вместо `!important`, токены `--nc-*` вместо предвычисленных hex-значений и `color-mix()` вместо замороженной матрицы оттенков.

| Проект | Статус | Демо |
|---|---|---|
| [NightVue](https://github.com/nightrunner91/nightvue) | Заархивирован (Vue 2 EOL) | [nightrunner91.github.io/nightvue](https://nightrunner91.github.io/nightvue/) |
| [NightPack](https://github.com/nightrunner91/nightpack) | Заархивирован (Webpack 4) | Публичного демо нет |

Гайд по миграции в [документации](https://nightcss.vercel.app/ru/migration/) сопоставляет старые классы, брейкпоинты и Sass-хелперы с NightCSS.

## Разработка

### Доступные скрипты

| Команда | Описание |
|---|---|
| `npm run build` | Собрать и минифицировать CSS в `dist/` |
| `npm run lint` | Проверить исходный CSS через Stylelint |
| `npm test` | Запустить проверки размера, слоёв, Sass, заморозки API и checker |
| `npm run check` | Прогнать `nightcss-check` по исходному CSS |
| `npm run test:check` | Запустить fixture-набор checker |
| `npm run checker:api` | Перегенерировать снимок классов и токенов для checker |
| `npm run test:size` | Проверить бюджет размера в gzip |
| `npm run test:layers` | Проверить порядок слоёв, отсутствие `!important` и дублей селекторов |
| `npm run test:modules` | Проверить, что файлы семейств покрывают все классы полного бандла утилит |
| `npm run test:scss` | Скомпилировать Sass-сабпак и убедиться, что он осовременен |
| `npm run test:api` | Сравнить собранные классы и токены `--nc-*` с замороженным снимком |
| `npm run test:docs` | Прогнать axe-проверки и Playwright-скриншоты собранной документации |
| `npm run changeset` | Записать релизную заметку и тип бампа для изменений |
| `npm run version` | Применить изменения и обновить `CHANGELOG.md` |
| `npm run release` | Опубликовать неопубликованные версии с provenance |

### Запуск тестов

```bash
npm test
```

Набор проверяет, что ядро остаётся в пределах 8 KB gzip, лёгкий дефолт — в пределах 16 KB, полный бандл — в пределах 25 KB, а порядок слоёв, гарантия отсутствия `!important`, отсутствие дублей селекторов и покрытие классов модулями семейств соблюдаются в собранном выводе. Он также компилирует Sass-сабпак и сравнивает каждый собранный класс и токен `--nc-*` с `tests/api-snapshot.json`, поэтому случайное переименование или удаление падает до публикации.

### Релизы

Релизы ведутся через [Changesets](https://github.com/changesets/changesets):

1. Добавьте changeset для каждого пользовательского изменения: `npm run changeset`.
2. Запушьте в `main`. Release-workflow откроет pull request **Version Packages**.
3. Смержьте этот PR. Workflow опубликует пакет в npm с provenance, создаст git-тег и GitHub-релиз.

В репозитории должен быть секрет `NPM_TOKEN` с правами на публикацию. Бампи версий в PR обновляют `package.json` и `CHANGELOG.md`; не редактируйте их вручную.

## История изменений

См. [CHANGELOG.md](CHANGELOG.md).

## Участие в разработке

Мы приветствуем вклад в развитие проекта. Прочитайте [CONTRIBUTING.md](CONTRIBUTING.md) и сначала откройте issue, чтобы обсудить желаемые изменения.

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
