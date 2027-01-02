const fs = require("node:fs");
const path = require("node:path");

const BASE = "https://dlcstories.github.io";
const books = JSON.parse(fs.readFileSync("data/books.json", "utf8"));
const esc = (value = "") => String(value).replace(/[&<>"']/g, c => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[c]));

const urls = [BASE + "/"];
for (const book of books) {
  if (!book.slug || !/^[a-z0-9-]+$/.test(book.slug)) {
    console.warn("Skipping book with invalid slug:", book.slug);
    continue;
  }

  const title = book.title || "Untitled";
  const author = book.author || "DLC Stories";
  const description = book.synopsis && !/will be added soon/i.test(book.synopsis)
    ? book.synopsis
    : `Discover ${title} by ${author} in the DLC Stories Malayalam book catalogue.`;
  const url = `${BASE}/books/${book.slug}/`;
  const cover = book.cover ? `../../${book.cover.replace(/^\/+/, "")}` : "";
  const imageUrl = book.cover ? `${BASE}/${book.cover.replace(/^\/+/, "")}` : "";
  const downloadUrl = book.downloadPageUrl || book.downloadUrl || book.downloadFile || "";
  const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#191b1a">
<title>${esc(title)} by ${esc(author)} | DLC Stories</title>
<meta name="description" content="${esc(description.slice(0, 155))}">
<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="${url}">
<meta property="og:type" content="book">
<meta property="og:site_name" content="DLC Stories">
<meta property="og:title" content="${esc(title)} by ${esc(author)} | DLC Stories">
<meta property="og:description" content="${esc(description.slice(0, 200))}">
<meta property="og:url" content="${url}">
${imageUrl ? `<meta property="og:image" content="${imageUrl}">` : ""}
<meta name="twitter:card" content="${imageUrl ? "summary_large_image" : "summary"}">
<script type="application/ld+json">${JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Book",
  name: title,
  author: { "@type": "Person", name: author },
  inLanguage: book.language || "Malayalam",
  genre: book.category || undefined,
  description,
  url,
  image: imageUrl || undefined
})}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../../styles.css?v=20270102-1">
<style>
.book-page{min-height:calc(100vh - 82px);padding:clamp(48px,7vw,88px) clamp(7%,calc((100vw - 1160px)/2),12%);display:grid;grid-template-columns:minmax(220px,340px) minmax(0,1fr);gap:clamp(38px,7vw,100px);align-items:start;background:radial-gradient(ellipse at 18% 45%,#a88b5a12,transparent 38%),#191b1a;color:#f4f0e7}
.book-cover-wrap{position:relative;width:100%;max-width:340px;margin:0 auto}
.book-page img,.book-placeholder{display:block;width:100%;aspect-ratio:2/3;object-fit:cover;border:1px solid #ffffff16;box-shadow:0 28px 65px #0009;border-radius:3px}
.book-cover-wrap:after{content:"";position:absolute;inset:12px -12px -12px 12px;border:1px solid #aa8a5355;border-radius:3px;z-index:0;pointer-events:none}
.book-cover-wrap img,.book-cover-wrap .book-placeholder{position:relative;z-index:1}
.book-placeholder{display:grid;place-content:center;text-align:center;background:linear-gradient(145deg,#40463e,#171b19);color:#c5a66b;font:600 30px 'Playfair Display',serif}
.book-copy{min-width:0;max-width:760px;padding-top:5px}
.book-page .eyebrow{color:#c5a66b;font-size:9px;letter-spacing:2.5px;margin:0 0 14px}
.book-page h1{font:600 clamp(36px,4.5vw,62px)/1.08 'Playfair Display',serif;letter-spacing:-1.5px;margin:0 0 12px;color:#f5f0e7}
.book-author{color:#c5a66b;font-size:14px;margin:0 0 20px}
.book-meta{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 28px;color:#d9c79f;font-size:10px;letter-spacing:.04em}
.book-meta span{border:1px solid #aa8a5355;background:#aa8a530d;padding:8px 12px;border-radius:2px}
.book-description{line-height:1.95;color:#c6c0b5;white-space:pre-wrap;max-width:68ch;font-size:14px;margin:0 0 26px}
.book-actions{display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin-top:30px}
.book-cta{display:inline-flex;min-height:50px;min-width:190px;align-items:center;justify-content:center;gap:14px;padding:0 24px;background:linear-gradient(135deg,#d5b777,#ad8d51);color:#191b1a;font-size:12px;font-weight:700;letter-spacing:.25px;border:1px solid #e2c98f;border-radius:3px;box-shadow:0 10px 24px #0003;transition:transform .22s ease,box-shadow .22s ease,filter .22s ease}
.book-cta:hover{transform:translateY(-2px);box-shadow:0 15px 30px #0005;filter:brightness(1.05)}
.book-back{display:inline-flex;align-items:center;min-height:46px;padding:0 4px;color:#d8c9a8;border-bottom:1px solid #756342;padding-bottom:2px;font-size:11px;transition:color .2s,border-color .2s}
.book-back:hover{color:#e6c77f;border-color:#e6c77f}
@media(max-width:760px){.book-page{min-height:0;grid-template-columns:1fr;padding:42px 6% 58px;gap:34px}.book-cover-wrap{width:min(68%,250px)}.book-copy{text-align:center;margin:0 auto}.book-page h1{font-size:clamp(32px,8vw,45px);letter-spacing:-.8px}.book-description{text-align:left;font-size:13px;line-height:1.85}.book-meta{justify-content:center;margin-bottom:22px}.book-actions{flex-direction:column;align-items:stretch;gap:13px;margin-top:24px}.book-cta{width:100%;max-width:360px;margin:0 auto}.book-back{justify-content:center;align-self:center}.book-author{margin-bottom:17px}}
@media(prefers-reduced-motion:reduce){.book-cta,.book-back{transition:none}}
</style>
</head>
<body>
<header class="topbar"><a class="brand" href="../../"><span class="brand-mark">D</span><span><b>DLC STORIES</b><small>A WORLD BEYOND WORDS</small></span></a><nav><a href="../../">Home</a><a href="../../#discover">Discover</a><a href="../../#originals">DLC Originals</a><a href="../../#authors">Authors</a></nav><a class="join" href="../../#discover">Explore stories <span>↗</span></a></header>
<main class="book-page">
<div class="book-cover-wrap">${cover ? `<img src="${esc(cover)}" alt="${esc(title)} book cover" fetchpriority="high">` : '<div class="book-placeholder">DLC<br>STORIES</div>'}</div>
<section class="book-copy"><p class="eyebrow">DLC STORIES · BOOK CATALOGUE</p><h1>${esc(title)}</h1><p class="book-author">By ${esc(author)}</p>
<div class="book-meta">${[book.category, book.language, book.format, book.status].filter(Boolean).map(x => `<span>${esc(x)}</span>`).join("")}</div>
<p class="book-description">${esc(description)}</p>
${downloadUrl ? `<div class="book-actions"><a class="book-cta" href="${esc(downloadUrl)}" target="_blank" rel="noopener">Read / Download <span>↗</span></a><a class="book-back" href="../../#discover">← Back to the library</a></div>` : `<p class="book-description">Reading and download details will be available when this title is published.</p><a class="book-back" href="../../#discover">← Back to the library</a>`}</section></main>
<footer class="site-footer">
  <div class="footer-main">
    <a class="brand footer-brand" href="../../" aria-label="DLC Stories home"><span class="brand-mark">D</span><span>DLC <b>STORIES</b><small>DEEPENING THE LITERARY CONNECTIONS</small></span></a>
    <div class="footer-about"><h2>About Us</h2><p>DLC Stories is an independent literary platform from Kerala, bringing together stories, novels, poems and new creative voices. Our aim is to make reading more enjoyable and help literature reach more people.</p></div>
    <div class="footer-social"><h2>Connect</h2><p>Follow DLC Stories and stay connected with our latest updates.</p><div class="footer-social-links"><a href="https://www.facebook.com/dlcstories" target="_blank" rel="noopener noreferrer" aria-label="DLC Stories on Facebook">Facebook ↗</a><a href="https://instagram.com/dlcstories" target="_blank" rel="noopener noreferrer" aria-label="DLC Stories on Instagram">Instagram ↗</a></div></div>
  </div>
  <div class="footer-bottom"><p>© 2026 DLC Stories. All rights reserved.</p><nav aria-label="Footer navigation"><a href="../../">Home</a><a href="../../team.html">Meet the Team</a><a href="https://dlcarticles.blogspot.com/" target="_blank" rel="noopener noreferrer">Articles</a><a href="https://dlcreaders.blogspot.com/" target="_blank" rel="noopener noreferrer">Ezhuthidam</a><a href="../../#discover">Explore the library</a></nav></div>
</footer>
</body></html>`;

  const output = path.join("books", book.slug, "index.html");
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, page);
  urls.push(url);
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(url => `  <url><loc>${url}</loc></url>`).join("\n")}\n</urlset>\n`;
fs.writeFileSync("sitemap.xml", sitemap);
console.log(`Generated ${urls.length - 1} book pages and sitemap.xml`);
