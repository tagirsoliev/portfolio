# Карта проекта

## Сейчас

```text
src/
  pages/index.astro          главная, `/`: собирает секции внутри BaseLayout
  layouts/BaseLayout.astro   общий шаблон: <head>, шрифты, шапка, <main>, подвал
  components/                секции главной: Header, Hero, Skills, Projects,
                             About, Contacts, Footer; ProjectCard — карточка проекта
  data/skills.ts             справочник навыков: ключ SkillId → название и иконка
  assets/icons/              SVG-иконки технологий и контактов, импортируются как компоненты
  styles/global.css          вход Tailwind; шрифты тем → font-sans / font-serif
public/                      копируется в сайт как есть (favicon)
astro.config.mjs             настройки Astro: плагин Tailwind для Vite, шрифты (Fonts API)
tsconfig.json                строгий TypeScript, пресет Astro
```

Генерируется и в git не попадает: `.astro/` — типы Astro, `dist/` — сборка.

## Как работает

`src/pages/` — маршруты по файлам: `roadmap.astro` станет `/roadmap`. Код между `---` выполняется при сборке, в браузер уходит готовый HTML. JS в браузер — только из тегов `<script>` в компонентах.

- **Шрифты** — Fonts API: при сборке скачиваются с Fontsource и раздаются с нашего сайта. Exo 2 (тёмная тема) предзагружается, PT Serif (светлая) — нет.
- **Навыки** — один справочник в `data/skills.ts`. Секция «Навыки» и теги проектов ссылаются на навык по ключу `SkillId`, поэтому название и иконка заданы в одном месте, а опечатку в ключе ловит TypeScript.

## План

- `src/data/` — проекты и узлы роадмапа с типами.
- `src/pages/roadmap.astro` — страница `/roadmap`.
- Языки — EN под `/en/`, RU без префикса (i18n-маршруты Astro).
