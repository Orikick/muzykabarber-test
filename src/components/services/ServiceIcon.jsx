// Мінімалістичні лінійні іконки послуг (48×48, колір — currentColor).
// Назву іконки задає поле `icon` у src/data/services.js.

const icons = {
  // Чоловіча стрижка — ножиці
  scissors: (
    <>
      <circle cx="14" cy="35" r="6" />
      <circle cx="34" cy="35" r="6" />
      <path d="M18.4 30.8 37 7M29.6 30.8 11 7" />
    </>
  ),

  // Стрижка + борода — ножиці та борода
  'haircut-beard': (
    <>
      <g transform="translate(2 2) scale(0.5)">
        <circle cx="14" cy="35" r="6" vectorEffect="non-scaling-stroke" />
        <circle cx="34" cy="35" r="6" vectorEffect="non-scaling-stroke" />
        <path d="M18.4 30.8 37 7M29.6 30.8 11 7" vectorEffect="non-scaling-stroke" />
      </g>
      <g transform="translate(18 18) scale(0.62)">
        <path d="M10 13v8c0 11.5 6.3 20 14 20s14-8.5 14-20v-8" vectorEffect="non-scaling-stroke" />
        <path d="M16 26.5c2.5-2.6 5.5-2.8 8-.6 2.5-2.2 5.5-2 8 .6" vectorEffect="non-scaling-stroke" />
      </g>
    </>
  ),

  // Подовжена стрижка — гребінець і довге хвилясте волосся
  'long-hair': (
    <>
      <rect x="8" y="9" width="32" height="6" rx="2" />
      <path d="M12 15v6M16.5 15v6M21 15v6M25.5 15v6M30 15v6M34.5 15v6" />
      <path d="M8 30c4 3 8 3 12 0s8-3 12 0 6 2 8 1" />
      <path d="M8 38c4 3 8 3 12 0s8-3 12 0 6 2 8 1" />
    </>
  ),

  // Стрижка під насадку — машинка
  clipper: (
    <>
      <path d="M15 12h18v6H15z" />
      <path d="M17 7v5M21 7v5M25 7v5M29 7v5M33 7v5" />
      <path d="M16 18h16v17a7 7 0 0 1-7 7h-2a7 7 0 0 1-7-7z" />
      <path d="M24 24v6" />
    </>
  ),

  // Стрижка бороди — вуса та борода
  beard: (
    <>
      <path d="M10 13v8c0 11.5 6.3 20 14 20s14-8.5 14-20v-8" />
      <path d="M16 26.5c2.5-2.6 5.5-2.8 8-.6 2.5-2.2 5.5-2 8 .6" />
      <path d="M21 33h6" />
    </>
  ),

  // Камуфляж сивини — пензлик і крапля фарби
  'tint-brush': (
    <>
      <path d="M37 7 26 18" />
      <path d="M23.5 15.5l9 9" />
      <path d="M24 16 13 27c-1 1-1 2.6 0 3.6l5.4 5.4c1 1 2.6 1 3.6 0l11-11" />
      <path d="M15 29l4 4" />
      <path d="M37 31s-4 5-4 8a4 4 0 0 0 8 0c0-3-4-8-4-8z" />
    </>
  ),

  // Бразильське фарбування — мисочка для фарби з пензлем
  'color-bowl': (
    <>
      <path d="M7 24h34c0 9.4-7.6 17-17 17S7 33.4 7 24z" />
      <path d="M13 31h22" />
      <path d="M27 24 38 7" />
      <path d="M35.5 5.5 41 9" />
    </>
  ),

  // Дитяча стрижка — дитяче обличчя з чубчиком
  kid: (
    <>
      <circle cx="24" cy="26" r="14" />
      <path d="M17.5 14.5c2-5 9-6.5 11.5-2.5-3 .3-5 1.6-6 4" />
      <circle cx="19" cy="25" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="29" cy="25" r="1.2" fill="currentColor" stroke="none" />
      <path d="M19.5 31c2.6 2.4 6.4 2.4 9 0" />
    </>
  ),

  // Батько та син — дві фігури
  'father-son': (
    <>
      <circle cx="17" cy="15" r="6" />
      <path d="M6 41v-4c0-6.6 4.9-11 11-11s11 4.4 11 11v4" />
      <circle cx="34" cy="22" r="4.5" />
      <path d="M27 41v-3c0-4.4 3.1-7.5 7-7.5s7 3.1 7 7.5v3" />
    </>
  ),

  // Хімічна завивка — кучері
  curls: (
    <>
      <path d="M14 7c-4.5 3.5 4.5 7 0 10.5s4.5 7 0 10.5 4.5 7 0 10.5" />
      <path d="M24 9c-4.5 3.5 4.5 7 0 10.5s4.5 7 0 10.5 4.5 7 0 10.5" />
      <path d="M34 7c-4.5 3.5 4.5 7 0 10.5s4.5 7 0 10.5 4.5 7 0 10.5" />
    </>
  ),

  // Укладка — фен
  dryer: (
    <>
      <path d="M29 9a10 10 0 0 1 0 20H13l-6-3V12l6-3z" />
      <circle cx="29" cy="19" r="3.5" />
      <path d="M24 29l2 12h7l-1.5-12" />
    </>
  ),
};

export default function ServiceIcon({ name, size = 44, className }) {
  const content = icons[name] ?? icons.scissors;

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {content}
    </svg>
  );
}
