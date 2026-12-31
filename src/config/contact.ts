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
  icra: "Merhaba, icra takibi / ihalenin feshi süreci hakkında ön bilgilendirme talep ediyorum.",
  gayrimenkul:
    "Merhaba, gayrimenkul / ortaklığın giderilmesi (izale-i şuyu) süreci hakkında ön bilgilendirme talep ediyorum.",
  isKira:
    "Merhaba, iş hukuku / kira ve tahliye süreci hakkında ön bilgilendirme talep ediyorum.",
  iletisim: "Merhaba, hukuki bir konu hakkında bilgi almak istiyorum.",
  en: "Hello, I would like initial information regarding a legal matter in Fethiye / Turkey.",
} as const;

export function getWhatsAppLink(message?: string): string {
  const base = `https://wa.me/${CONTACT.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function getTelegramLink(): string {
  return CONTACT.telegramBotUrl || CONTACT.telegramUrl;
}
