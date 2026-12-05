# Bang & Olufsen — Адаптивний лендінг

- **Варіант:** Bang & Olufsen (B&O)
- **Макет Figma:** [BOSE / Bang & Olufsen Landing Page](https://www.figma.com/design/xlVUXiPZ3hdpEFIIC0qbTL/BOSE-New-Version)
- **Демо (GitHub Pages):** https://yashchukstanislav.github.io/landing-bang-olufsen/

---

## Команди запуску

```bash
# Встановлення залежностей
npm install

# Запуск локального сервера розробки (Vite)
npm run dev

# Збірка оптимізованої продакшн-версії у папку dist/
npm run build

# Локальний попередній перегляд зібраної версії
npm run preview

# Перевірка стилів лінтером (Stylelint)
npm run lint

# Автоматичне форматування коду (Prettier)
npm run format

# Генерація адаптивних зображень (AVIF, WebP, JPG) через sharp
npm run images
```

---

## Декомпозиція сторінки на BEM-блоки

Верстка побудована за методологією **BEM** із розділенням на каркасні класи (`l-*`), незалежні компоненти та класи станів (`is-*`):

### Каркас (`layout`)

- `l-header` — верхня панель сторінки;
- `l-main` — основний контент сторінки;
- `l-container` — центрувальний контейнер з адаптивними бічними відступами;
- `l-grid` — 2/6/12-колонкова модульна сітка на базі CSS Grid.

### Компоненти (`modules`)

- `logo` — векторний логотип бренду `BANG & OLUFSEN`;
- `header-actions` — контейнер дій у шапці (телефон + кнопка меню);
- `phone-link` — посилання швидкого дзвінка з прихованим номером на мобільних екранах;
- `burger-btn` — кнопка відкриття навігаційного оверлею;
- `menu` — повноекранне навігаційне меню без використання JavaScript (`:target`);
- `nav` — список навігаційних посилань по секціях сторінки;
- `hero` — перший екран з адаптивним зображенням (`<picture>`) та головним заголовком;
- `section` — універсальна обгортка секцій із типовими вертикальними відступами та заголовком `section__title`;
- `recommended` — секція рекомендованих товарів;
- `product-card` — картка товару (зображення, назва, опис, ціна, ховер-масштабування);
- `button` — універсальна акцентна кнопка (`View all`, `Send`);
- `categories` — секція категорій продукції («Sound. Vision. It’s your pick.»);
- `category-card` — картка категорії з парною галереєю зображень та підписом;
- `about` — секція історії бренду («Timeless, for 50 years and counting») з повноекранним банером і двоколонковим текстовим блоком;
- `contact` — підвал сторінки (`<footer>`) із секцією зворотного зв’язку;
- `contact-form` — форма зворотного зв’язку з валідацією полів (`Name`, `Email`, `Message`);
- `contact-info` — блок контактних даних (`Phone`, `Email`, `Address`).

### Стани (`state`)

- `is-hidden` — візуально приховані елементи для скрінрідерів (доступні підписи `<label>` у формі).

---

## Архітектура стилів

Стилі організовані на препроцесорі **SCSS** за багаторівневою модульною архітектурою з точкою входу `src/styles/main.scss`:

```text
src/styles/
├── abstracts/          # Змінні кольорів, шрифтів, радіусів, функції (rem) та міксини брейкпоінтів
│   ├── _variables.scss
│   ├── _functions.scss
│   └── _mixins.scss
├── base/               # Скидання стандартних стилів браузера та базові налаштування типографіки
│   ├── _reset.scss
│   └── _typography.scss
├── layout/             # Сітка та глобальні структурні контейнери
│   ├── _l-container.scss
│   ├── _l-grid.scss
│   └── _l-header.scss
├── modules/            # Ізольовані стилі кожного окремого BEM-блоку
│   ├── _logo.scss
│   ├── _header-actions.scss
│   ├── _menu.scss
│   ├── _nav.scss
│   ├── _hero.scss
│   ├── _section.scss
│   ├── _recommended.scss
│   ├── _product-card.scss
│   ├── _button.scss
│   ├── _categories.scss
│   ├── _category-card.scss
│   ├── _about.scss
│   ├── _contact.scss
│   ├── _contact-form.scss
│   └── _contact-info.scss
├── state/              # Допоміжні класи станів та керування прокруткою при відкритому меню
│   └── _states.scss
└── main.scss           # Головний файл підключення всіх шарів через @use
```

---

## Параметри сітки та реалізація

Адаптивність реалізована за принципом **Mobile First** з використанням міксинів `@include tablet` (`min-width: 744px`) та `@include desktop` (`min-width: 1260px`):

| Параметр                                         | Mobile (`320px`) | Tablet (`744px`) |            Desktop (`1260px`)            |
| :----------------------------------------------- | :--------------: | :--------------: | :--------------------------------------: |
| **Кількість колонок**                            |       `2`        |       `6`        |                   `12`                   |
| **Міжколонковий інтервал (`column-gap`)**        |      `20px`      |      `24px`      |                  `24px`                  |
| **Бічні відступи контейнера (`padding-inline`)** |      `20px`      |      `72px`      |                 `120px`                  |
| **Максимальна ширина контенту**                  |      `100%`      |      `100%`      | `1020px` (`max-width: 1260px` із полями) |

Сітка реалізована через компонент `.l-grid` (`display: grid; grid-template-columns: repeat(var(--columns), 1fr)`), де кількість колонок керується CSS-змінною `--columns`, а елементи розміщуються за допомогою `grid-column: span N` або `grid-column: 1 / -1`.

---

## Перевірка якості

### 1. Звірка з макетом (PerfectPixel)

#### Mobile (320px)

![PerfectPixel 320px](./docs/screenshots/perfectpixel-320.jpg)

#### Tablet (744px)

![PerfectPixel 744px](./docs/screenshots/perfectpixel-744.jpg)

#### Desktop (1260px)

![PerfectPixel 1260px](./docs/screenshots/perfectpixel-1260.jpg)

---

### 2. Валідація HTML (W3C Markup Validation Service)

Результат перевірки: **0 помилок, 0 попереджень**. Інформаційні повідомлення `Info: Trailing slash on void elements` генеруються автоматично збирачем Vite під час обробки шляхів до асетів у тегах `<source>` та `<img>` і є цілком коректними для HTML5.

![W3C Validator Result](./docs/screenshots/w3c-validator.png)

---

### 3. Продуктивність та доступність (Google PageSpeed Insights)

#### Mobile (Performance: 99, Accessibility: 95, Best Practices: 100, SEO: 100)

![PageSpeed Mobile](./docs/screenshots/pagespeed-mobile.jpg)

#### Desktop (Performance: 100, Accessibility: 95, Best Practices: 100, SEO: 100)

![PageSpeed Desktop](./docs/screenshots/pagespeed-desktop.jpg)
