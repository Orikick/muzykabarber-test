# Muzyka Barbershop — сайт

Новий сайт для [muzykabarbershop.com.ua](https://muzykabarbershop.com.ua): **Vite + React 19 + React Router 7**, звичайний CSS.
Кожна сторінка під час збірки генерується в готовий HTML (prerender), щоб Google бачив увесь текст.

## Запуск

```bash
npm install
npm run images    # (необов'язково) заново завантажити фото зі старого сайту і зробити WebP
npm run images:optimize   # конвертувати фото з images-original/ у WebP (public/images/)
npm run dev       # розробка → http://localhost:5173
npm run build     # продакшн-збірка → dist/ (HTML для кожної сторінки + sitemap.xml + robots.txt)
npm run preview   # перегляд зібраної версії
```

Потрібен Node.js 20.19+ або 22.12+.

## Фото

Усі фото на сайті — у форматі **WebP** (у ~4 рази легші за JPG/PNG).
Оригінали лежать у `images-original/` — у збірку сайту вони не потрапляють.

**Нове фото:** покладіть JPG/PNG у `images-original/<barbers|services|lookbook|brand>/` і виконайте
`npm run images:optimize` — у `public/images/` з'явиться `.webp` з тією ж назвою; у даних вказуйте шлях до `.webp`.
Правила розміру для кожної папки — у `scripts/optimize-images.mjs`. Прев'ю для соцмереж (`og-image.jpg`) робиться з `brand/hero`.

## Сторінки

| URL                      | Сторінка                                                                |
| ------------------------ | ----------------------------------------------------------------------- |
| `/`                      | Головна: перший екран, про нас, прайс, стрижки, барбери, сертифікат, контакти |
| `/posluhy/`              | Усі послуги та ціни                                                     |
| `/posluhy/<slug>/`       | Послуга: опис, що входить, ціни, FAQ, фото, запис                       |
| `/stryzhky/`             | Види стрижок                                                            |
| `/stryzhky/<slug>/`      | Стрижка (фейд, кроп, квіф): опис, варіанти, кому підходить, фото        |
| інше                     | 404                                                                     |

## Де що редагувати

```
src/data/
  site.js       назва, телефони, філії, графік, соцмережі, посилання на запис (EasyWeek), переваги
  services.js   послуги: ціни, тривалість, тексти, FAQ, галерея, SEO-заголовки
  haircuts.js   види стрижок (стилі)
  barbers.js    барбери для слайдера
src/seo/
  meta.js       <title>, description, canonical для кожної сторінки + список сторінок для prerender
  schema.js     розмітка JSON-LD (HairSalon для кожної філії, Service, FAQPage, BreadcrumbList)
src/styles/variables.css   кольори (#e9b42a / #070707), шрифти
scripts/
  prerender.mjs      генерація HTML, sitemap.xml, robots.txt (викликається з npm run build)
  fetch-images.mjs   завантаження фото зі старого сайту
```

**Нова послуга / стрижка** — додайте об'єкт у `services.js` / `haircuts.js`. Сторінка, пункт у прайсі, sitemap і мета-теги з'являться автоматично.

**Галерея** (`media`): `{ type: 'image', src, alt }`, `{ type: 'video', src, poster }`, `{ type: 'youtube', id, title }`.

## SEO-чекліст перед запуском

- [ ] Перевірити й доповнити тексти послуг і стрижок (зараз — чернетка)
- [ ] Додати більше реальних фото робіт, особливо для «Хімічна завивка»
- [ ] Уточнити актуальний склад барберів (в EasyWeek він інший, ніж на старому сайті)
- [ ] Перевірити `site.url` у `src/data/site.js` — від нього будуються canonical і sitemap
- [ ] Після запуску: додати `sitemap.xml` у Google Search Console
- [ ] Google Business Profile для кожної філії з посиланням на сайт

## Деплой

Будь-який статичний хостинг (Netlify, Vercel, Cloudflare Pages тощо): команда збірки `npm run build`, папка `dist`.
Для невідомих адрес хостинг віддає `dist/404.html`.
