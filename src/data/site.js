// Загальна інформація про барбершоп.
// Джерело: muzykabarbershop.com.ua та онлайн-запис EasyWeek (жовтень 2026).

export const site = {
  name: 'Muzyka Barbershop',
  shortName: 'Muzyka',
  // Адреса сайту без слеша в кінці — потрібна для canonical, sitemap і розмітки
  url: 'https://muzykabarbershop.com.ua',
  city: 'Львів',
  tagline: 'Чоловічі стрижки та бороди у Львові',
  foundedYear: 2021,
  logo: '/images/brand/logo.svg',

  phone: '+38 (093) 073-70-00',
  phoneHref: 'tel:+380930737000',

  // Онлайн-запис (EasyWeek). Усі кнопки «Записатися» ведуть сюди.
  bookingUrl: 'https://widget.easyweek.io/muzykabarbershop/team',

  // Подарункові сертифікати купуються через Telegram
  certificateUrl: 'https://t.me/barbermuzyka',

  schoolName: 'Muzyka Barber School',
  schoolUrl: 'https://barbersschool.com.ua/',

  workingHours: [
    { days: 'Пн – Сб', hours: '10:00 – 20:00', schema: 'Mo-Sa 10:00-20:00' },
    { days: 'Нд', hours: '10:00 – 19:00', schema: 'Su 10:00-19:00' },
  ],

  socials: [
    { name: 'Instagram', url: 'https://www.instagram.com/muzyka_barbershop/', icon: 'instagram' },
    { name: 'Telegram', url: 'https://t.me/barbermuzyka', icon: 'telegram' },
    { name: 'Facebook', url: 'https://www.facebook.com/Muzyka-Barber-shop-124286768965944', icon: 'facebook' },
  ],

  stats: [
    { value: '10+', label: 'років роботи з професіоналами' },
    { value: '>500', label: 'чоловіків приходять до нас щомісяця' },
    { value: '87%', label: 'клієнтів рекомендують нас друзям' },
  ],

  images: {
    // Фон першого екрана: кадр з відео (показується, поки відео вантажиться,
    // і замість відео при «зменшити рух» / режимі економії трафіку)
    hero: '/images/brand/hero-video.webp',
    // Прев'ю для соцмереж (JPG 1200×630 — WebP підтримують не всі месенджери)
    ogImage: '/images/brand/og-image.jpg',
    // Оригінал — images-original/videos/1102.mp4; тут стиснена версія (H.264, без звуку)
    heroVideo: '/videos/1102.mp4',
    // Легша версія для телефонів і планшетів (720p, ~1,5 МБ)
    heroVideoMobile: '/videos/1102-mobile.mp4',
    team: '/images/brand/team.webp',
    interior: '/images/brand/interior.webp',
    work: '/images/brand/work-fade.webp',
  },
};

// Філії. Перша — основна: її мапа показується за замовчуванням.
// mapQuery — що шукати на Google Maps (адреса або точна назва закладу з Google Maps).
// mapEmbed — (необов'язково) готовий src з Google Maps → «Поділитися» → «Вставити карту»;
//            якщо вказано, використовується замість mapQuery.
export const locations = [
  {
    id: 'pidmurna',
    name: 'Muzyka Barbershop',
    city: 'Львів',
    street: 'вул. Підмурна, 20',
    mapQuery: 'вулиця Підмурна, 20, Львів',
    postalCode: '79000',
    phone: '+38 (093) 073-70-00',
    phoneHref: 'tel:+380930737000',
    geo: { lat: 49.846385, lng: 24.026192 },
  },
  {
    id: 'linkolna',
    name: 'Muzyka Barbershop 2',
    city: 'Львів',
    street: 'вул. Лінкольна, 6Б',
    mapQuery: 'вулиця Лінкольна, 6Б, Львів',
    phone: '+38 (096) 169-70-00',
    phoneHref: 'tel:+380961697000',
  },
  {
    id: 'vynnyky',
    name: 'Muzyka Barbershop Винники',
    city: 'Винники',
    street: 'вул. Івасюка, 50А',
    mapQuery: 'вулиця Івасюка, 50А, Винники',
    phone: '+38 (093) 193-70-00',
    phoneHref: 'tel:+380931937000',
  },
];

export const navLinks = [
  { label: 'Послуги', to: '/posluhy/' },
  { label: 'Стрижки', to: '/stryzhky/' },
  { label: 'Барбери', to: '/#barbers' },
  { label: 'Сертифікат', to: '/#certificate' },
  { label: 'Контакти', to: '/#contacts' },
];

// Переваги (блок «Про нас»)
export const features = [
  { icon: 'music', title: 'Плейлист', text: 'Використовуємо вишуканий плейлист з хорошою музикою.' },
  { icon: 'coffee', title: 'Атмосфера', text: 'Кава вранці та віскі ввечері — допоможуть розслабитись.' },
  { icon: 'sparkle', title: 'Косметика', text: 'Працюємо тільки з перевіреними брендами.' },
  { icon: 'shield', title: 'Чистота', text: 'Ретельна дезінфекція та стерилізація інструментів.' },
];
