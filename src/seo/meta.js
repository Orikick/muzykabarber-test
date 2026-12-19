// Мета-теги для кожної сторінки. Використовується:
//  - під час prerender (scripts/prerender.mjs) — потрапляє в HTML для Google;
//  - у браузері (hooks/usePageMeta.js) — оновлює <title> при переході між сторінками.
import { site } from '../data/site.js';
import { services, getServiceBySlug, servicePath } from '../data/services.js';
import { haircuts, getHaircutBySlug, haircutPath } from '../data/haircuts.js';
import { salonsSchema, breadcrumbsSchema, serviceSchema, faqSchema } from './schema.js';

const HOME = { name: 'Головна', path: '/' };
const SERVICES = { name: 'Послуги', path: '/posluhy/' };
const HAIRCUTS = { name: 'Стрижки', path: '/stryzhky/' };

function normalize(pathname) {
  const clean = pathname.split(/[?#]/)[0] || '/';
  return clean.endsWith('/') ? clean : `${clean}/`;
}

export function getPageMeta(rawPathname) {
  const pathname = normalize(rawPathname);
  const base = {
    canonical: `${site.url}${pathname}`,
    image: `${site.url}${site.images.ogImage}`,
    noindex: false,
    jsonLd: [],
  };

  if (pathname === '/') {
    return {
      ...base,
      title: `${site.name} — барбершоп у Львові | Чоловічі стрижки та бороди`,
      description:
        'Muzyka Barbershop — барбершоп у центрі Львова та у Винниках. Чоловічі стрижки, бороди, камуфляж сивини, дитячі стрижки. Онлайн-запис.',
      jsonLd: salonsSchema(),
    };
  }

  if (pathname === SERVICES.path) {
    return {
      ...base,
      title: `Послуги та ціни — барбершоп у Львові | ${site.name}`,
      description: `Ціни на чоловічі стрижки, стрижку бороди, камуфляж сивини та інші послуги у ${site.name}, Львів. Від ${Math.min(...services.map((s) => s.priceFrom))} ₴.`,
      jsonLd: [breadcrumbsSchema([HOME, SERVICES])],
    };
  }

  if (pathname === HAIRCUTS.path) {
    return {
      ...base,
      title: `Чоловічі стрижки: ${haircuts.map((h) => h.title.toLowerCase()).join(', ')} | ${site.name}`,
      description: `Види чоловічих стрижок з фото робіт наших барберів: ${haircuts.map((h) => h.title.toLowerCase()).join(', ')}. Барбершоп ${site.name}, Львів.`,
      jsonLd: [breadcrumbsSchema([HOME, HAIRCUTS])],
    };
  }

  const serviceMatch = pathname.match(/^\/posluhy\/([^/]+)\/$/);
  if (serviceMatch) {
    const service = getServiceBySlug(serviceMatch[1]);
    if (service) {
      const path = servicePath(service.slug);
      return {
        ...base,
        title: service.metaTitle,
        description: service.metaDescription,
        jsonLd: [
          serviceSchema(service, path),
          breadcrumbsSchema([HOME, SERVICES, { name: service.title, path }]),
          faqSchema(service.faq),
        ].filter(Boolean),
      };
    }
  }

  const haircutMatch = pathname.match(/^\/stryzhky\/([^/]+)\/$/);
  if (haircutMatch) {
    const haircut = getHaircutBySlug(haircutMatch[1]);
    if (haircut) {
      const path = haircutPath(haircut.slug);
      return {
        ...base,
        title: haircut.metaTitle,
        description: haircut.metaDescription,
        jsonLd: [breadcrumbsSchema([HOME, HAIRCUTS, { name: haircut.title, path }])],
      };
    }
  }

  return {
    ...base,
    title: `Сторінку не знайдено | ${site.name}`,
    description: 'Сторінку не знайдено.',
    noindex: true,
  };
}

/** Усі сторінки, які треба згенерувати в HTML (і додати в sitemap.xml) */
export function getPrerenderRoutes() {
  return [
    '/',
    SERVICES.path,
    ...services.map((s) => servicePath(s.slug)),
    HAIRCUTS.path,
    ...haircuts.map((h) => haircutPath(h.slug)),
  ];
}

const escapeHtml = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** HTML для <head> (використовується тільки при prerender) */
export function renderHeadTags(meta) {
  const tags = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    `<link rel="canonical" href="${meta.canonical}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeHtml(site.name)}" />`,
    `<meta property="og:locale" content="uk_UA" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:url" content="${meta.canonical}" />`,
    `<meta property="og:image" content="${meta.image}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
  if (meta.noindex) tags.push('<meta name="robots" content="noindex" />');
  for (const data of meta.jsonLd) {
    // "<" екрануємо, щоб текст не міг закрити тег <script>
    tags.push(`<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`);
  }
  return tags.join('\n    ');
}
