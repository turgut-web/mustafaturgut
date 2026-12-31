import { CONTACT } from "./contact";

export type Locale = "tr" | "en" | "ru" | "de";
export type PageKey = "home" | "about" | "icra" | "gayrimenkul" | "isKira" | "contact";

export const LOCALES: readonly Locale[] = ["tr", "en", "ru", "de"] as const;

export const ROUTES: Record<PageKey, Record<Locale, string>> = {
  home: {
    tr: "/",
    en: "/en/",
    ru: "/ru/",
    de: "/de/",
  },
  about: {
    tr: "/hakkimda/",
    en: "/en/about/",
    ru: "/ru/about/",
    de: "/de/about/",
  },
  icra: {
    tr: "/icra-ve-ihalenin-feshi/",
    en: "/en/enforcement-and-auction-cancellation/",
    ru: "/ru/ispolnitelnoe-proizvodstvo-i-otmena-torgov/",
    de: "/de/zwangsvollstreckung-und-auktionsanfechtung/",
  },
  gayrimenkul: {
    tr: "/gayrimenkul-ve-izale-i-suyu/",
    en: "/en/real-estate-and-partition-lawsuits/",
    ru: "/ru/nedvizhimost-i-razdel-dolej/",
    de: "/de/immobilienrecht-und-teilungsklagen/",
  },
  isKira: {
    tr: "/is-kira-ve-turizm-uyusmazliklari/",
    en: "/en/labor-lease-and-tourism-disputes/",
    ru: "/ru/trudovoe-arendnoe-i-turisticheskoe-pravo/",
    de: "/de/arbeits-miet-und-tourismusrecht/",
  },
  contact: {
    tr: "/iletisim/",
    en: "/en/contact/",
    ru: "/ru/contact/",
    de: "/de/contact/",
  },
};

export function getAlternateUrls(pageKey: PageKey): Record<Locale, string> {
  const origin = CONTACT.siteUrl.replace(/\/$/, "");
  const map = ROUTES[pageKey];
  return {
    tr: `${origin}${map.tr}`,
    en: `${origin}${map.en}`,
    ru: `${origin}${map.ru}`,
    de: `${origin}${map.de}`,
  };
}

export function getLanguageSwitchLinks(pageKey?: PageKey): Array<{
  code: Locale;
  label: string;
  title: string;
  href: string;
}> {
  const target = ROUTES[pageKey || "home"];
  return [
    { code: "tr", label: "TR", title: "Türkçe", href: target.tr },
    { code: "en", label: "EN", title: "English", href: target.en },
    { code: "ru", label: "RU", title: "Русский", href: target.ru },
    { code: "de", label: "DE", title: "Deutsch", href: target.de },
  ];
}

export interface LocaleUiStrings {
  siteName: string;
  ogLocale: string;
  inLanguage: string;
  navAriaLabel: string;
  langAriaLabel: string;
  menuOpenLabel: string;
  menuCloseLabel: string;
  directMessagingLabel: string;
  headerCtaLabel: string;
  navItems: Array<{ href: string; label: string }>;
  defaultDescription: string;
  footerDesc: string;
  footerContactHeading: string;
  footerOfficeLabel: string;
  footerMobileLabel: string;
  footerTelegramCta: string;
  footerAreasHeading: string;
  footerLinks: Array<{ href: string; label: string }>;
  footerRights: string;
  footerDisclaimer: string;
  availableLanguagesSchema: string[];
}

export const UI_STRINGS: Record<Locale, LocaleUiStrings> = {
  tr: {
    siteName: CONTACT.officeName,
    ogLocale: "tr_TR",
    inLanguage: "tr-TR",
    navAriaLabel: "Ana menü",
    langAriaLabel: "Dil seçimi",
    menuOpenLabel: "Menüyü aç",
    menuCloseLabel: "Menüyü kapat",
    directMessagingLabel: "Doğrudan mesajlaşma",
    headerCtaLabel: "Avukata Sor",
    navItems: [
      { href: ROUTES.home.tr, label: "Ana Sayfa" },
      { href: ROUTES.about.tr, label: "Hakkımda" },
      { href: ROUTES.icra.tr, label: "İcra ve İhale" },
      { href: ROUTES.gayrimenkul.tr, label: "Gayrimenkul" },
      { href: ROUTES.isKira.tr, label: "İş ve Kira" },
      { href: ROUTES.contact.tr, label: "İletişim" },
    ],
    defaultDescription:
      "Av. Mustafa Turgut Hukuk Bürosu — Muğla ilçeleri ve İstanbul ekseninde taşınmaz, icra, ihalenin feshi, kira ve iş hukuku bilgilendirme platformu.",
    footerDesc:
      "Bakırköy/İstanbul merkezli ofisimizle Muğla ilinin tüm ilçelerinde (Fethiye, Göcek, Seydikemer, Dalaman, Ortaca, Bodrum, Marmaris, Milas, Menteşe, Datça) hukuki danışmanlık ve dava takibi.",
    footerContactHeading: "İletişim ve Adres",
    footerOfficeLabel: "Tel:",
    footerMobileLabel: "Cep / WhatsApp:",
    footerTelegramCta: "Telegram'dan Ulaşın",
    footerAreasHeading: "Sayfalar ve Çalışma Alanları",
    footerLinks: [
      { href: ROUTES.about.tr, label: "Hakkımda" },
      { href: ROUTES.icra.tr, label: "İcra Hukuku ve İhalenin Feshi" },
      { href: ROUTES.gayrimenkul.tr, label: "Gayrimenkul ve İzale-i Şuyu" },
      { href: ROUTES.isKira.tr, label: "İş, Kira ve Turizm Uyuşmazlıkları" },
      { href: ROUTES.contact.tr, label: "İletişim" },
    ],
    footerRights: "Tüm hakları saklıdır.",
    footerDisclaimer:
      "Bu internet sitesindeki içerikler 1136 sayılı Avukatlık Kanunu ve Türkiye Barolar Birliği Reklam Yasağı Yönetmeliği çerçevesinde yalnızca genel bilgilendirme amaçlıdır; hukuki mütalaa veya vekalet ilişkisi doğurmaz.",
    availableLanguagesSchema: ["Turkish", "English", "Russian", "German"],
  },
  en: {
    siteName: "Av. Mustafa Turgut Law Office",
    ogLocale: "en_US",
    inLanguage: "en-US",
    navAriaLabel: "Main navigation",
    langAriaLabel: "Language selection",
    menuOpenLabel: "Open menu",
    menuCloseLabel: "Close menu",
    directMessagingLabel: "Direct messaging",
    headerCtaLabel: "Ask a Lawyer",
    navItems: [
      { href: ROUTES.home.en, label: "Home" },
      { href: ROUTES.about.en, label: "About" },
      { href: ROUTES.icra.en, label: "Enforcement" },
      { href: ROUTES.gayrimenkul.en, label: "Real Estate" },
      { href: ROUTES.isKira.en, label: "Labor & Lease" },
      { href: ROUTES.contact.en, label: "Contact" },
    ],
    defaultDescription:
      "Av. Mustafa Turgut Law Office — Legal information and representation across Muğla (Fethiye, Bodrum, Marmaris) and Istanbul in Turkey.",
    footerDesc:
      "Bakırköy/Istanbul headquarters with active litigation and legal representation across all Muğla districts (Fethiye, Göcek, Bodrum, Marmaris, Dalaman, Seydikemer, Ortaca, Milas, Datça).",
    footerContactHeading: "Contact & Office",
    footerOfficeLabel: "Office:",
    footerMobileLabel: "Mobile / WhatsApp:",
    footerTelegramCta: "Message on Telegram",
    footerAreasHeading: "Practice Areas",
    footerLinks: [
      { href: ROUTES.about.en, label: "About the Practice" },
      { href: ROUTES.icra.en, label: "Enforcement & Auction Cancellation" },
      { href: ROUTES.gayrimenkul.en, label: "Real Estate & Partition Lawsuits" },
      { href: ROUTES.isKira.en, label: "Labor, Lease & Tourism Disputes" },
      { href: ROUTES.contact.en, label: "Contact" },
    ],
    footerRights: "All rights reserved.",
    footerDisclaimer:
      "Provided for general informational purposes only in accordance with Turkish Bar Association regulations; does not constitute legal advice or establish an attorney-client relationship.",
    availableLanguagesSchema: ["English", "Turkish", "Russian", "German"],
  },
  ru: {
    siteName: "Адвокатское бюро Av. Mustafa Turgut",
    ogLocale: "ru_RU",
    inLanguage: "ru-RU",
    navAriaLabel: "Основная навигация",
    langAriaLabel: "Выбор языка",
    menuOpenLabel: "Открыть меню",
    menuCloseLabel: "Закрыть меню",
    directMessagingLabel: "Прямые каналы связи",
    headerCtaLabel: "Задать вопрос",
    navItems: [
      { href: ROUTES.home.ru, label: "Главная" },
      { href: ROUTES.about.ru, label: "Об адвокате" },
      { href: ROUTES.icra.ru, label: "Торги и взыскание" },
      { href: ROUTES.gayrimenkul.ru, label: "Недвижимость" },
      { href: ROUTES.isKira.ru, label: "Аренда и труд" },
      { href: ROUTES.contact.ru, label: "Контакты" },
    ],
    defaultDescription:
      "Адвокатское бюро Av. Mustafa Turgut — правовое сопровождение и информация по недвижимости, торгам, аренде и трудовым спорам в Мугле и Стамбуле.",
    footerDesc:
      "Головной офис в Бакыркёй / Стамбул и ведение судебных дел во всех районах провинции Мугла (Фетхие, Гёчек, Бодрум, Мармарис, Даламан, Сейдикемер, Ортаджа, Милас, Датча).",
    footerContactHeading: "Контакты и адрес",
    footerOfficeLabel: "Тел.:",
    footerMobileLabel: "Моб. / WhatsApp:",
    footerTelegramCta: "Написать в Telegram",
    footerAreasHeading: "Направления практики",
    footerLinks: [
      { href: ROUTES.about.ru, label: "Об адвокате" },
      { href: ROUTES.icra.ru, label: "Исполнительное производство и торги" },
      { href: ROUTES.gayrimenkul.ru, label: "Недвижимость и раздел долей" },
      { href: ROUTES.isKira.ru, label: "Труд, аренда и туризм" },
      { href: ROUTES.contact.ru, label: "Контакты" },
    ],
    footerRights: "Все права защищены.",
    footerDisclaimer:
      "Материалы сайта носят исключительно информационный характер в соответствии с Законом Турции об адвокатуре и правилами Коллегии адвокатов Турции (TBB) и не являются юридической консультацией или договором поручения.",
    availableLanguagesSchema: ["Russian", "Turkish", "English", "German"],
  },
  de: {
    siteName: "Kanzlei Av. Mustafa Turgut",
    ogLocale: "de_DE",
    inLanguage: "de-DE",
    navAriaLabel: "Hauptnavigation",
    langAriaLabel: "Sprachauswahl",
    menuOpenLabel: "Menü öffnen",
    menuCloseLabel: "Menü schließen",
    directMessagingLabel: "Direkte Kontaktkanäle",
    headerCtaLabel: "Anwalt fragen",
    navItems: [
      { href: ROUTES.home.de, label: "Startseite" },
      { href: ROUTES.about.de, label: "Über mich" },
      { href: ROUTES.icra.de, label: "Vollstreckung" },
      { href: ROUTES.gayrimenkul.de, label: "Immobilien" },
      { href: ROUTES.isKira.de, label: "Miete & Arbeit" },
      { href: ROUTES.contact.de, label: "Kontakt" },
    ],
    defaultDescription:
      "Rechtsanwaltskanzlei Av. Mustafa Turgut — Rechtliche Informationen und Prozessführung in Muğla (Fethiye, Bodrum, Marmaris) und Istanbul.",
    footerDesc:
      "Kanzleisitz in Bakırköy/Istanbul sowie aktive Prozess- und Vollstreckungsvertretung in der gesamten Provinz Muğla (Fethiye, Göcek, Bodrum, Marmaris, Dalaman, Seydikemer, Ortaca, Milas, Datça).",
    footerContactHeading: "Kontakt & Kanzlei",
    footerOfficeLabel: "Telefon:",
    footerMobileLabel: "Mobil / WhatsApp:",
    footerTelegramCta: "Nachricht per Telegram",
    footerAreasHeading: "Tätigkeitsbereiche",
    footerLinks: [
      { href: ROUTES.about.de, label: "Über mich" },
      { href: ROUTES.icra.de, label: "Zwangsvollstreckung & Versteigerung" },
      { href: ROUTES.gayrimenkul.de, label: "Immobilienrecht & Teilungsklagen" },
      { href: ROUTES.isKira.de, label: "Arbeits-, Miet- & Tourismusrecht" },
      { href: ROUTES.contact.de, label: "Kontakt" },
    ],
    footerRights: "Alle Rechte vorbehalten.",
    footerDisclaimer:
      "Alle Inhalte dieser Website dienen gemäß dem türkischen Rechtsanwaltsgesetz und den Richtlinien der türkischen Anwaltskammer (TBB) ausschließlich der allgemeinen Information und begründen kein Mandatsverhältnis.",
    availableLanguagesSchema: ["German", "Turkish", "English", "Russian"],
  },
};
