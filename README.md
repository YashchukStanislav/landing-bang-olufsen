# Keepsake — Digital & Branding Agency (Vite + Pug + SCSS)

Адаптивний лендінг агенції **Keepsake**, реалізований з використанням модульного шаблонізатора **Pug**, препроцесора **SCSS** (7-1 архітектура), оптимізації зображень та збірника **Vite**.

## Демо

- **GitHub Pages:** [https://yashchukstanislav.github.io/landing-keepsake-vite/](https://yashchukstanislav.github.io/landing-keepsake-vite/)

## Стек технологій

- **Збірка:** Vite, PostCSS (Autoprefixer)
- **Розмітка:** Pug (layouts, includes, data, mixins з `block` та `&attributes`)
- **Стилі:** SCSS (`@use` / `@forward`, функції `sass:math`, мапи, міксини, CSS Custom Properties)
- **Графіка:** адаптивні зображення `<picture>` у форматах AVIF, WebP та JPEG
- **Якість коду:** Stylelint, Prettier, Husky + lint-staged
- **Інтерактивність:** чистий HTML5 + CSS3 (мобільне бургер-меню, фільтрація портфоліо, _Load more_, валідація форми підписки)

## Структура проєкту

```text
src/
├── assets/images/    # Оптимізовані зображення (AVIF, WebP, JPG)
├── components/       # Header, Footer та секції лендінгу
├── data/             # Масиви даних для шаблонів (site.pug)
├── includes/         # Meta-теги та підключення шрифтів
├── layouts/          # Базовий HTML-макет (main.pug)
├── mixins/           # Повторно використовувані Pug-міксини
├── pages/            # Точка входу (index.pug)
└── styles/           # Модульні SCSS-стилі (utils, base, components, layout)
```

## Команди

```bash
npm install          # Встановлення залежностей
npm run dev          # Локальний dev-сервер із HMR
npm run build        # Production-збірка у папку dist/
npm run preview      # Попередній перегляд зібраного dist/
npm run lint         # Перевірка SCSS через Stylelint
npm run format       # Автоформатування через Prettier
```
