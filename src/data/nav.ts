// Same menu options as eie.no. Only two destinations are built:
//   • Selge bolig        → /selge-bolig
//   • Finn kontor › Eiendomsmegler (+ "Finn eiendomsmegler") → /meglere
// Every other option is intentionally left without a link.

export type NavLink = { label: string; href?: string; note?: string };
export type NavGroup = {
  label: string;
  href?: string;
  intro: string;
  links: NavLink[];
  feature?: { img: string; title: string; text: string; href?: string; cta: string };
};

export const office = {
  name: 'EIE Majorstuen & St. Hanshaugen',
  short: 'Majorstuen & St. Hanshaugen',
  street: 'Hegdehaugsveien 24',
  zip: '0352 Oslo',
  phone: '21 01 68 00',
  phoneHref: 'tel:+4721016800',
  email: 'majorstuen@eie.no',
  booking: 'https://eiemeglerbooking.no/department/1868',
  areas: [
    'Majorstuen',
    'Frogner',
    'Homansbyen',
    'Fagerborg',
    'St. Hanshaugen',
    'Adamstuen',
    'Alexander Kiellands plass',
    'Fredensborg',
  ],
};

export const utilityLeft: NavLink[] = [
  { label: 'Finn eiendomsmegler', href: '/meglere' },
  { label: 'Finn advokat' },
];

export const groups: NavGroup[] = [
  {
    label: 'Kjøpe bolig',
    intro: 'Finn drømmeboligen og bli trygg gjennom hele kjøpsprosessen.',
    links: [
      { label: 'Boliger til salgs' },
      { label: 'Nybygg til salgs' },
      { label: 'Kjøpsprosessen' },
      { label: 'Boligkjøperregister' },
    ],
    feature: {
      img: '/img/photo/flytting.webp',
      title: 'Boligkjøperregister',
      text: 'Bli varslet om boliger før de legges ut.',
      cta: 'Registrer deg',
    },
  },
  {
    label: 'Selge bolig',
    href: '/selge-bolig',
    intro: 'Premium rådgivning og løsninger skreddersydd for deg og din bolig.',
    links: [
      { label: 'Skal du selge bolig?', href: '/selge-bolig' },
      { label: 'Salgsprosessen', href: '/selge-bolig#salgsprosessen' },
      { label: 'Boligprisstatistikk' },
    ],
    feature: {
      img: '/img/photo/eie-skilt.webp',
      title: 'Skal du selge bolig?',
      text: 'Slik oppnår du et optimalt salgsresultat med EIE.',
      href: '/selge-bolig',
      cta: 'Les mer',
    },
  },
  {
    label: 'Boligverdi',
    intro: 'Få kvalifisert boligverdi – og følg med på verdien over tid.',
    links: [
      { label: 'Verdivurdering' },
      { label: 'E-takst' },
      { label: 'Meglerbooking' },
      { label: 'Verdiovervåkning' },
    ],
    feature: {
      img: '/img/photo/stue-peis.webp',
      title: 'Bestill verdivurdering',
      text: 'Vi kommer på befaring og gir deg en reell boligverdi.',
      href: '/selge-bolig#verdivurdering',
      cta: 'Bestill',
    },
  },
  {
    label: 'Finn kontor',
    intro: 'Lokale eksperter som kjenner menneskene og markedet.',
    links: [{ label: 'Eiendomsmegler', href: '/meglere' }, { label: 'Advokat' }],
    feature: {
      img: '/img/photo/premium-radgivning.webp',
      title: 'Møt meglerne',
      text: '18 medarbeidere på Majorstuen & St. Hanshaugen.',
      href: '/meglere',
      cta: 'Se alle',
    },
  },
  {
    label: 'EIE konsern',
    intro: 'Premium rådgivning innenfor eiendom, nybygg, næringsmegling og advokattjenester.',
    links: [
      { label: 'Om EIE' },
      { label: 'Ledige stillinger' },
      { label: 'EIE administrasjon' },
      { label: 'EIE eiendomsmegling' },
      { label: 'EIE advokat' },
      { label: 'EIE nybygg' },
      { label: 'EIE næringsmegling' },
      { label: 'EIE boligmagasin' },
    ],
  },
];

export const valueLinks: NavLink[] = [
  { label: 'Bransjens høyeste faglige krav' },
  { label: 'EIE meglerbooking' },
  { label: 'EIE boligverdi' },
  { label: 'EIE verdiovervåkning' },
  { label: 'EIE portalen' },
  { label: 'EIE look digital markedsføring' },
  { label: 'EIE bærekraft' },
];

export const footerCols = [
  {
    title: 'Kjøpe bolig',
    links: ['Boliger til salgs', 'Kjøpsprosessen', 'Boligkjøperregister', 'Finn boliger'],
  },
  {
    title: 'Selge bolig',
    links: [
      'Salgsprosessen',
      'Verdivurdering',
      'Meglerbooking',
      'Verdiovervåkning',
      'Prisliste EIE eiendomsmegling',
      'Prisliste Anticimex boligselgerforsikring',
    ],
  },
  {
    title: 'Om oss',
    links: ['Om EIE', 'Finn meglerkontor', 'Eiendomsmegler i Oslo', 'Ledige stillinger', 'Samarbeidspartnere', 'Gullmeglere'],
  },
  {
    title: 'Nyttige lenker',
    links: ['Starte eget meglerkontor', 'Kontakt oss', 'Artikler', 'Finn bolig'],
  },
];
