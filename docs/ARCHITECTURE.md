# Карта проекта

## Сейчас

```text
src/
  pages/index.astro     главная, `/`
  styles/global.css     вход Tailwind: @import "tailwindcss"
public/                 копируется в сайт как есть (иконки)
astro.config.mjs        настройки Astro; плагин Tailwind для Vite
tsconfig.json           строгий TypeScript, пресет Astro
```

Генерируется и в git не попадает: `.astro/` — типы Astro, `dist/` — сборка.

## Как работает

`src/pages/` — маршруты по файлам: `roadmap.astro` станет `/roadmap`. Код между `---` выполняется при сборке, в браузер уходит готовый HTML. JS в браузер — только из тегов `<script>` в компонентах.

## План

- `src/layouts/` — общий шаблон страниц: `<head>`, шапка, подвал.
- `src/components/` — секции главной и узлы роадмапа.
- `src/data/` — проекты, навыки, узлы роадмапа с типами.
- Языки — EN под `/en/`, RU без префикса (i18n-маршруты Astro).
