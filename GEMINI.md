# Project: mustafaturgut.av.tr

## Core Mandates
- **Site:** mustafaturgut.av.tr (Av. Mustafa Turgut Hukuk Bürosu)
- **Technology:** Astro + Cloudflare Pages (Static, fast, ad-free).
- **Legal Compliance:** Strictly adhere to the Turkey Bar Association (TBB) advertising ban. No exaggerated promises, no "best lawyer" claims, no price competition, and no aggressive marketing language. All content must be informational.
- **Strategic Focus:**
    - **Regions:** Istanbul and Muğla/Fethiye (especially targeting the April 2027 relocation).
    - **Niches:** Partition lawsuits (izale-i şuyu), shared agricultural lands, labor claims, tourism/summer rentals, eviction, and foreign property owners.
- **URL Structure:** Preserve old WordPress link formats (e.g., `/example-post/` root structure without dates).
- **Language Strategy:**
    - Initial: Turkish (`/`) and English (`/en/`).
    - Future: Russian (`/ru/`) and Ukrainian (`/uk/`).
    - Foreign Leads: First contact via WhatsApp and Telegram for written preliminary assessment.
- **Security:** Never commit `.env` files, API keys, or client/case information to GitHub.

---

# mustafaturgut.av.tr — Proje ve Yerel SEO Kuralları

## 1. Proje Kimliği ve Hedef
- **Site:** mustafaturgut.av.tr (Av. Mustafa Turgut)
- **Teknoloji:** Astro + Cloudflare Pages (statik, ultra hızlı, gereksiz JS yok)
- **Coğrafi Odak:** Fethiye, Göcek, Seydikemer, Dalaman, Bodrum ve Muğla geneli (yüz yüze ve uzaktan hukuki danışmanlık/dava takibi)
- **Öncelikli Alanlar:** Taşınmaz ve ortaklığın giderilmesi, kira ve tahliye, icra ve ihalenin feshi, turizm/otel iş hukuku, tazminat hukuku.

## 2. TBB Reklam Yasağı ve Hukuki Üslup (KESİN KURALLAR)
- Tüm metinler Türkiye Barolar Birliği Reklam Yasağı Yönetmeliği sınırları içinde kalan, iddialı fakat ölçülü başlık diliyle, **bilgilendirme amaçlı**, nesnel ve ölçülü bir dille yazılır; yerli hukuk terminolojisi kullanılır.
- **YASAKLI İFADELER:** "en iyi avukat", "uzman avukat", "kesin çözüm", "garanti", "%100 başarı", "hemen arayın", "ücretsiz danışmanlık", "rakipsiz", "en hızlı sonuç" ve benzeri ticari/iddialı sıfatlar kesinlikle kullanılamaz.
- Korku pompalayan, yönlendirici veya tıklama tuzağı (clickbait) başlıklar atılmaz.
- Bilgilendirici içeriklerin sonunda tek cümlelik sade hukuki uyarı yer alır: *"Bu içerik genel bilgilendirme amaçlıdır; her somut olay kendi belgeleri ve süreleri çerçevesinde değerlendirilmelidir."*
- **Doğruluk Kuralı:** Emin olunmayan Yargıtay esas/karar numarası veya güncel parasal sınır uydurulmaz. Gerekirse `[DOĞRULANACAK: Güncel harç/sınır]` etiketi bırakılır.

## 3. Yerel SEO ve İçerik Mimarisi
- **Doğrudan Cevap:** İlk paragraf (ilk 80-100 kelime) okuyucunun temel sorusuna lafı dolandırmadan net cevap verir.
- **Doğal Yerel Bağlam:** "Fethiye" ve "Muğla" kelimeleri metne yapay şekilde doldurulmaz (keyword stuffing yasak). Bunun yerine görevli/yetkili mahkeme (ör. Fethiye Sulh Hukuk Mahkemesi, Muğla İş Mahkemeleri, Fethiye İcra Dairesi) ve bölgesel uygulama özellikleri doğal akışta belirtilir.
- **Taranabilir Yapı:** Uzun paragraf blokları yerine her 2-3 paragrafta bir alt başlık (H2/H3), madde listesi veya "Süre / Görevli Mahkeme / Gerekli Belgeler" özet tablosu kullanılır.
- **Zorunlu Avukat Dokunuşu Alanı:** Her yeni içerikte, uygulamadaki kritik bir ayrıntının bizzat Av. Mustafa Turgut tarafından eklenmesi için şu blok bırakılır:
  `<!-- [AVUKAT NOTU: Buraya sahadan 2-3 cümlelik somut usul/uygulama uyarısı eklenecek] -->`
- **SSS (FAQ) Bölümü:** Her sayfanın sonunda doğrudan arama niyetine karşılık veren 4-5 adet kısa ve net soru-cevap bulunur.
- **İç Linkleme:** Yeni eklenen her sayfa, sitedeki ilgili en az 2-3 mevcut sayfaya doğal metin içi bağlantılarla (anchor text) bağlanır.

## 4. Astro Teknik SEO ve Şema Standartları
- **URL Yapısı:** Türkçe karakter içermeyen, küçük harfli, kısa ve tireli slug'lar kullanılır (`/fethiye-kiraci-tahliye-davasi`).
- **Meta Etiketleri:**
  - `title`: 50-60 karakter, ana konu + yerel bağlam + `| Av. Mustafa Turgut`
  - `description`: 140-155 karakter, net özet ve bilgilendirici çağrı
  - `canonical`: Her sayfada tam canonical URL tanımlı olur.
- **Yapısal Veri (JSON-LD):**
  - Bilgilendirme sayfalarına `Article` (author: `Av. Mustafa Turgut`) ve `FAQPage` şeması eklenir.
  - İletişim/hakkında şablonunda `LegalService` / `Attorney` şeması tutarlı tutulur.
- **Performans:** Yeni harici kütüphane eklenmez, gereksiz istemci tarafı JavaScript yazılmaz; görsel eklenirse `webp`/`avif` formatında ve açıklayıcı `alt` metniyle eklenir.

## 5. Resmi İletişim Bilgileri ve Tek Dilli İletişim Kuralı
- **Merkezi Kaynak Dosya:** Tüm telefon, WhatsApp, Telegram ve adres bilgileri mutlaka `src/config/contact.ts` üzerinden çekilir; sayfalara sabit/yer tutucu numara yazılmaz.
- **Resmi İletişim Kanalları:**
  - **WhatsApp & Mobil:** `905324776634` (`0532 477 66 34` / `+90 532 477 66 34`)
  - **Sabit Ofis Hattı:** `(0212) 543 26 03`
  - **Telegram:** `https://t.me/turguthukuk_bot` (`@turguthukuk_bot` — 4 dilli Cloudflare Worker ön-karşılama botu, şahsi bildirim alıcısı `@turgut342`; yönetim dosyası `src/config/contact.ts`)
- **Tek Dilli İletişim Kutusu (`src/components/ContactCta.astro`):** Her dil sayfasında iletişim kutusu yalnızca o sayfanın dilinde olur; karışık dil (ör. Türkçe sayfada İngilizce paragraf) veya "planlanan diller" notu yazılmaz.
- **İnsani ve TBB Uyumlu CTA Dili:** Soğuk/bürokratik ifadeler ("Yazılı Başvuru" vb.) yerine insani, anlaşılır ve TBB reklam yasağı sınırına uygun çağrılar ("Avukata Sor", "Ask a Lawyer", "WhatsApp'tan Yazın", "Telegram'dan Ulaşın") kullanılır.
- **Zorunlu KVKK / Vekalet Notu:** İletişim bloklarının hemen altında iletişim kurmanın vekalet ilişkisi doğurmadığına ve ilk aşamada kimlik/hassas belge paylaşılmaması gerektiğine dair tek cümlelik sade not yer alır.

## 6. Ajan Çalışma Protokolü (Antigravity / Gemini CLI)
Bir yeni içerik veya SEO güncellemesi istendiğinde şu sırayı izle:
1. Mevcut sayfa şablonunu, `src/content/` (veya `src/pages/`) yapısını ve mevcut iç link verilebilecek URL listesini oku.
2. Yukarıdaki TBB, yerel SEO ve Astro kurallarına uygun taslak sayfayı oluştur.
3. Her içerik veya sayfa güncellemesinden sonra `npm run build` ve ardından `npm run seo:check` komutlarını çalıştırarak sıfır derleme hatası, sıfır kırık iç link, geçerli JSON-LD çıktısı, `sitemap-index.xml`/`robots.txt` varlığı ve TBB uyumluluğunu doğrula.
4. Özet raporda eklenen dosyayı, iç linkleri ve `[AVUKAT NOTU]` ile `[DOĞRULANACAK]` alanlarını listele.
5. **Kullanıcı açıkça onay vermeden `git push` veya canlı deploy komutu çalıştırma.**
