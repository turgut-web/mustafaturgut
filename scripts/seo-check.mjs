import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const CANDIDATE_DIRS = [
  path.join(ROOT, "dist"),
  path.join(ROOT, ".cloudflare", "output", "v1", "workers", "default", "assets"),
];

const TBB_BANNED_PHRASES = [
  "en iyi avukat",
  "uzman avukat",
  "kesin çözüm",
  "garanti",
  "%100",
  "ücretsiz danışmanlık",
  "rakipsiz",
  "hemen arayın",
  "şubemiz",
  "fethiye şubesi",
  "branch office",
  "best lawyer",
  "100% guarantee",
  "free consultation",
  "лучший адвокат",
  "бесплатная консультация",
  "100% гарантия",
  "филиал",
  "bester anwalt",
  "kostenlose beratung",
  "erfolgsgarantie",
  "zweigstelle",
];

function findHtmlFiles(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...findHtmlFiles(full));
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      results.push(full);
    }
  }
  return results;
}

function decodeEntities(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .trim();
}

function hasUtf8Bom(filePath) {
  const buf = fs.readFileSync(filePath);
  for (let i = 0; i <= buf.length - 3; i++) {
    if (buf[i] === 0xef && buf[i + 1] === 0xbb && buf[i + 2] === 0xbf) {
      return true;
    }
  }
  return false;
}

function resolveBuildDir() {
  for (const dir of CANDIDATE_DIRS) {
    if (fs.existsSync(dir) && findHtmlFiles(dir).length > 0) {
      return dir;
    }
  }
  return null;
}

const buildDir = resolveBuildDir();
if (!buildDir) {
  console.error(
    "[FAIL] Derlenmiş HTML çıktısı bulunamadı (dist/ veya .cloudflare/output/.../assets). Önce `npm run build` çalıştırın."
  );
  process.exit(1);
}

const relBuildDir = path.relative(ROOT, buildDir) || ".";
console.log(`\n=== mustafaturgut.av.tr SEO & TBB Denetimi ===`);
console.log(`Taranan çıktı klasörü: ${relBuildDir}\n`);

let failCount = 0;
let warnCount = 0;

function pass(msg) {
  console.log(`  [PASS] ${msg}`);
}
function warn(msg) {
  warnCount++;
  console.log(`  [WARN] ${msg}`);
}
function fail(msg) {
  failCount++;
  console.log(`  [FAIL] ${msg}`);
}

// 1. Global teknik dosyalar kontrolü
console.log("1) Teknik Dosyalar (sitemap, robots, _headers, _redirects)");

const sitemapIndexPath = path.join(buildDir, "sitemap-index.xml");
if (fs.existsSync(sitemapIndexPath)) {
  const xml = fs.readFileSync(sitemapIndexPath, "utf8");
  if (xml.includes("sitemap-0.xml")) {
    pass("sitemap-index.xml mevcut ve sitemap-0.xml bağlantısını içeriyor.");
  } else {
    warn("sitemap-index.xml mevcut ancak sitemap-0.xml referansı bulunamadı.");
  }
} else {
  fail("sitemap-index.xml bulunamadı.");
}

const robotsPath = path.join(buildDir, "robots.txt");
if (fs.existsSync(robotsPath)) {
  const robots = fs.readFileSync(robotsPath, "utf8");
  if (robots.includes("https://mustafaturgut.av.tr/sitemap-index.xml")) {
    pass("robots.txt mevcut ve sitemap-index.xml bildirimi doğru.");
  } else {
    fail("robots.txt içinde Sitemap: https://mustafaturgut.av.tr/sitemap-index.xml satırı eksik.");
  }
  if (/Disallow:\s*\/(product|products-by-id|recent-products|portfolio)/i.test(robots)) {
    fail("robots.txt eski WooCommerce/demo yollarını Disallow ile engelliyor (Google 404 göremez).");
  } else {
    pass("robots.txt eski demo yollarını engellemiyor (404 ile dizinden düşme aktif).");
  }
} else {
  fail("robots.txt bulunamadı.");
}

for (const cfFile of ["_headers", "_redirects"]) {
  const p = path.join(buildDir, cfFile);
  if (!fs.existsSync(p)) {
    fail(`${cfFile} çıktı klasöründe bulunamadı.`);
  } else if (hasUtf8Bom(p)) {
    fail(`${cfFile} dosyasında UTF-8 BOM tespit edildi (Cloudflare deploy hatası üretir).`);
  } else {
    pass(`${cfFile} mevcut ve UTF-8 BOM içermiyor.`);
  }
}

// 2. HTML sayfalarını tara
console.log("\n2) Sayfa Bazlı SEO, JSON-LD ve TBB Denetimi");
const htmlFiles = findHtmlFiles(buildDir).sort();

for (const filePath of htmlFiles) {
  const relPath = "/" + path.relative(buildDir, filePath).replace(/\\/g, "/");
  const is404 = /(^|\/)404(\/index)?\.html$/i.test(relPath);
  const html = fs.readFileSync(filePath, "utf8");

  console.log(`\nSayfa: ${relPath}${is404 ? " (404 Sayfası)" : ""}`);

  // Title
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  if (!titleMatch) {
    fail("<title> etiketi eksik.");
  } else {
    const titleText = decodeEntities(titleMatch[1]);
    const len = titleText.length;
    if (!is404 && (len < 50 || len > 60)) {
      warn(`<title> uzunluğu ${len} karakter (hedef: 50-60) -> "${titleText}"`);
    } else {
      pass(`<title> (${len} karakter): "${titleText}"`);
    }
  }

  // Meta description
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  if (!descMatch || !descMatch[1].trim()) {
    fail('<meta name="description"> eksik veya boş.');
  } else {
    const descText = decodeEntities(descMatch[1]);
    const len = descText.length;
    if (!is404 && (len < 140 || len > 155)) {
      warn(`<meta description> uzunluğu ${len} karakter (hedef: 140-155)`);
    } else {
      pass(`<meta description> (${len} karakter)`);
    }
  }

  // Robots / Canonical
  if (is404) {
    const robotsMeta = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i);
    if (robotsMeta && /noindex/i.test(robotsMeta[1])) {
      pass(`404 robots yönergesi doğru: "${robotsMeta[1]}"`);
    } else {
      fail('404 sayfasında <meta name="robots" content="noindex, follow"> eksik.');
    }
  } else {
    const robotsMeta = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i);
    if (robotsMeta && /max-image-preview:\s*large/i.test(robotsMeta[1])) {
      pass("robots max-image-preview:large aktif.");
    } else {
      fail('İndekslenen sayfada <meta name="robots" content="... max-image-preview:large"> eksik.');
    }

    const ogImageMeta = html.match(/<meta\s+property="og:image"\s+content="([^"]*)"/i);
    if (ogImageMeta && ogImageMeta[1].startsWith("https://mustafaturgut.av.tr/")) {
      pass(`og:image geçerli: ${ogImageMeta[1]}`);
    } else {
      fail("og:image eksik veya alan adı hatalı.");
    }

    const missingHreflang = ["tr", "en", "ru", "de", "x-default"].filter(
      (code) => !new RegExp(`<link\\s+rel="alternate"\\s+hreflang="${code}"\\s+href="https://mustafaturgut\\.av\\.tr/`, "i").test(html)
    );
    if (missingHreflang.length === 0) {
      pass("hreflang (tr, en, ru, de, x-default) eksiksiz.");
    } else {
      fail(`Eksik hreflang etiketleri: ${missingHreflang.join(", ")}`);
    }

    const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
    if (!canonMatch) {
      fail('<link rel="canonical"> etiketi eksik.');
    } else if (!canonMatch[1].startsWith("https://mustafaturgut.av.tr/")) {
      fail(`Canonical alan adı hatalı: ${canonMatch[1]}`);
    } else {
      pass(`Canonical: ${canonMatch[1]}`);
    }
  }

  // H1 count
  const h1Matches = html.match(/<h1(\s|>)/gi) || [];
  if (h1Matches.length === 1) {
    pass("Tam 1 adet <h1> mevcut.");
  } else {
    fail(`Sayfada ${h1Matches.length} adet <h1> bulundu (tam 1 adet olmalı).`);
  }

  // JSON-LD validation
  const ldMatches = [
    ...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi),
  ];
  if (!is404 && ldMatches.length === 0) {
    fail("JSON-LD yapısal verisi bulunamadı.");
  } else if (ldMatches.length > 0) {
    const types = [];
    let allValid = true;
    for (const m of ldMatches) {
      try {
        const parsed = JSON.parse(m[1]);
        if (!parsed["@context"] || !parsed["@type"]) {
          fail("JSON-LD içinde @context veya @type eksik.");
          allValid = false;
        } else {
          types.push(parsed["@type"]);
        }
      } catch (err) {
        fail(`Geçersiz JSON-LD sözdizimi: ${err.message}`);
        allValid = false;
      }
    }
    if (allValid) {
      pass(`Geçerli JSON-LD (${types.length} blok): ${types.join(", ")}`);
    }
  }

  // TBB banned phrases scan on visible body text
  const bodyMatch = html.match(/<body[\s\S]*<\/body>/i);
  const visibleText = (bodyMatch ? bodyMatch[0] : html)
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]+>/g, " ")
    .toLocaleLowerCase("tr-TR");

  const foundBanned = TBB_BANNED_PHRASES.filter((phrase) =>
    visibleText.includes(phrase.toLocaleLowerCase("tr-TR"))
  );
  if (foundBanned.length > 0) {
    fail(`TBB yasaklı ifade tespit edildi: ${foundBanned.join(", ")}`);
  } else {
    pass("TBB yasaklı reklam ifadesi bulunmadı.");
  }
}

console.log("\n=== Özet Rapor ===");
console.log(`Taranan sayfa sayısı: ${htmlFiles.length}`);
console.log(`Uyarı (WARN): ${warnCount}`);
console.log(`Hata  (FAIL): ${failCount}\n`);

if (failCount > 0) {
  process.exit(1);
}
