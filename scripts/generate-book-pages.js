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
<link rel="stylesheet" href="../../styles.css?v=20261231">
<style>
.book-page{min-height:75vh;padding:65px 9%;display:grid;grid-template-columns:minmax(180px,300px) minmax(0,1fr);gap:7%;align-items:center;background:#191b1a;color:#f4f0e7}
.book-page img,.book-placeholder{width:100%;aspect-ratio:2/3;object-fit:cover;box-shadow:0 25px 60px #0008}
.book-placeholder{display:grid;place-content:center;text-align:center;background:linear-gradient(145deg,#40463e,#171b19);color:#c5a66b;font:600 30px 'Playfair Display',serif}
.book-page h1{font:600 clamp(36px,5vw,62px)/1.1 'Playfair Display',serif;margin:14px 0}
.book-author{color:#c5a66b}.book-description{line-height:1.9;color:#c6c0b5;white-space:pre-wrap;max-width:65ch}
.book-meta{display:flex;gap:9px;flex-wrap:wrap;margin:22px 0;color:#c5a66b;font-size:11px;letter-spacing:.08em}
.book-meta span{border:1px solid #75634288;padding:8px 12px}
.book-cta{display:inline-block;margin-top:18px;padding:14px 20px;background:#c5a66b;color:#191b1a;font-size:12px;font-weight:700}
.book-back{display:inline-block;margin-top:28px;color:#d8c9a8;border-bottom:1px solid #756342;padding-bottom:6px;font-size:12px}
@media(max-width:650px){.book-page{grid-template-columns:1fr;padding:42px 7%;gap:28px}.book-page img,.book-placeholder{width:min(65%,240px);margin:auto}.book-copy{text-align:center}.book-description{text-align:left}.book-cta{display:flex;width:min(100%,320px);min-height:48px;align-items:center;justify-content:center;margin:22px auto 0;text-align:center}.book-back{display:table;margin:24px auto 0}}
</style>
</head>
<body>
<header class="topbar"><a class="brand" href="../../"><span class="brand-mark">D</span><span><b>DLC STORIES</b><small>A WORLD BEYOND WORDS</small></span></a><nav><a href="../../">Home</a><a href="../../#discover">Discover</a><a href="../../#originals">DLC Originals</a><a href="../../#authors">Authors</a></nav><a class="join" href="../../#discover">Explore stories <span>↗</span></a></header>
<main class="book-page">
${cover ? `<img src="${esc(cover)}" alt="${esc(title)} book cover" fetchpriority="high">` : '<div class="book-placeholder">DLC<br>STORIES</div>'}
<section class="book-copy"><p class="eyebrow">DLC STORIES · BOOK CATALOGUE</p><h1>${esc(title)}</h1><p class="book-author">By ${esc(author)}</p>
<div class="book-meta">${[book.category, book.language, book.format, book.status].filter(Boolean).map(x => `<span>${esc(x)}</span>`).join("")}</div>
<p class="book-description">${esc(description)}</p>
${downloadUrl ? `<a class="book-cta" href="${esc(downloadUrl)}" target="_blank" rel="noopener">Read / Download ↗</a>` : `<p class="book-description">Reading and download details will be available when this title is published.</p>`}
<a class="book-back" href="../../#discover">← Back to the DLC Stories library</a></section></main>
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
