export const CONTACT = {
  officeName: "Av. Mustafa Turgut Hukuk Bürosu",
  lawyerName: "Av. Mustafa Turgut",
  siteUrl: "https://mustafaturgut.av.tr",

  // Mobil & WhatsApp (tek merkezden yönetim)
  whatsappNumber: "905324776634",
  mobileDisplay: "0532 477 66 34",
  mobileInternationalDisplay: "+90 532 477 66 34",
  mobileTelHref: "tel:+905324776634",
  mobileSchema: "+90-532-477-66-34",

  // Sabit Ofis Hattı
  landlineDisplay: "(0212) 543 26 03",
  landlineTelHref: "tel:+902125432603",
  landlineSchema: "+90-212-543-26-03",

  // Telegram (BotFather bot bağlantısı aktif — şahsi hesap @turgut342 bildirim alıcısı olarak Worker'da tanımlı)
  telegramUsername: "turguthukuk_bot",
  telegramUrl: "https://t.me/turgut342",
  telegramBotUrl: "https://t.me/turguthukuk_bot" as string,
  telegramSubTr: "TR / EN / RU / DE • Ön Bilgilendirme",
  telegramSubEn: "TR / EN / RU / DE • Initial Inquiry",
  telegramSubRu: "TR / EN / RU / DE • Первичное обращение",
  telegramSubDe: "TR / EN / RU / DE • Ersteinschätzung",

  // Optimize WebP Görseller (Google Görsel SEO + Şema)
  portraitImage: "/images/av-mustafa-turgut.webp",
  portraitImageSmall: "/images/av-mustafa-turgut-320.webp",
  portraitImageUrl: "https://mustafaturgut.av.tr/images/av-mustafa-turgut.webp",
  officeImage: "/images/av-mustafa-turgut-hukuk-burosu-ofis.webp",
  officeImageSmall: "/images/av-mustafa-turgut-hukuk-burosu-ofis-640.webp",
  officeImageUrl: "https://mustafaturgut.av.tr/images/av-mustafa-turgut-hukuk-burosu-ofis.webp",

  // Merkez Adres
  address: {
    line1: "TEKİN PLAZA, Osmaniye Mah. Şirin Sok.",
    line2: "No:6/1/A D:14 Bakırköy / İstanbul",
    streetAddress: "TEKİN PLAZA, Osmaniye Mah. Şirin Sok. No:6/1/A D:14",
    locality: "Bakırköy",
    region: "İstanbul",
    country: "TR",
  },
} as const;

export const WHATSAPP_MESSAGES = {
  home: "Merhaba, hukuki süreç hakkında ön bilgilendirme talep ediyorum.",
  hakkimda: "Merhaba, hukuki süreç ve çalışma alanlarınız hakkında ön bilgilendirme talep ediyorum.",
  icra: "Merhaba, icra takibi / ihalenin feshi süreci hakkında ön bilgilendirme talep ediyorum.",
  gayrimenkul:
    "Merhaba, gayrimenkul / ortaklığın giderilmesi (izale-i şuyu) süreci hakkında ön bilgilendirme talep ediyorum.",
  isKira:
    "Merhaba, iş hukuku / kira ve tahliye süreci hakkında ön bilgilendirme talep ediyorum.",
  iletisim: "Merhaba, hukuki bir konu hakkında bilgi almak istiyorum.",
  en: "Hello, I would like initial information regarding a legal matter in Fethiye / Turkey.",
  enAbout: "Hello, I would like initial information regarding legal representation in Muğla / Istanbul.",
  enContact: "Hello, I would like to get in touch regarding a legal matter in Turkey.",
  enIcra: "Hello, I would like initial information regarding debt enforcement or auction cancellation in Turkey.",
  enGayrimenkul: "Hello, I would like initial information regarding real estate, title deed, or partition proceedings in Turkey.",
  enIsKira: "Hello, I would like initial information regarding a lease, eviction, or employment dispute in Turkey.",
  ru: "Здравствуйте, хочу получить первичную информацию по правовому вопросу в Турции (Мугла / Стамбул).",
  ruAbout: "Здравствуйте, хочу уточнить порядок правового сопровождения по делу в Мугле / Стамбуле.",
  ruContact: "Здравствуйте, хочу связаться по юридическому вопросу в Турции.",
  ruIcra: "Здравствуйте, хочу получить первичную информацию по исполнительному производству / отмене торгов в Турции.",
  ruGayrimenkul: "Здравствуйте, хочу получить первичную информацию по недвижимости, тапу или разделу долей в Турции.",
  ruIsKira: "Здравствуйте, хочу получить первичную информацию по вопросу аренды, выселения или трудового спора в Турции.",
  de: "Guten Tag, ich bitte um eine erste Information zu einer Rechtsangelegenheit in der Türkei (Muğla / Istanbul).",
  deAbout: "Guten Tag, ich möchte mich über eine rechtliche Vertretung in Muğla / Istanbul informieren.",
  deContact: "Guten Tag, ich möchte bezüglich einer Rechtsfrage in der Türkei Kontakt aufnehmen.",
  deIcra: "Guten Tag, ich bitte um eine erste Information zu Zwangsvollstreckung oder Versteigerungsanfechtung in der Türkei.",
  deGayrimenkul: "Guten Tag, ich bitte um eine erste Information zu Immobilienrecht, Tapu oder Teilungsklage in der Türkei.",
  deIsKira: "Guten Tag, ich bitte um eine erste Information zu Mietrecht, Räumung oder Arbeitsrecht in der Türkei.",
} as const;

export function getWhatsAppLink(message?: string): string {
  const base = `https://wa.me/${CONTACT.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function getTelegramLink(): string {
  return CONTACT.telegramBotUrl || CONTACT.telegramUrl;
}
