const fs = require('node:fs');
const path = require('node:path');
const books = JSON.parse(fs.readFileSync('data/books.json', 'utf8'));
const base = 'https://dlcstories.github.io';
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const urls = [base + '/'];
for (const book of books) {
  if (!book.slug || !/^[a-z0-9-]+$/.test(book.slug)) continue;
  const title = book.title || 'Untitled';
  const author = book.author || 'DLC Stories';
  const synopsis = book.synopsis && !/will be added soon/i.test(book.synopsis)
    ? book.synopsis : 'Discover ' + title + ' by ' + author + ' in the DLC Stories Malayalam book catalogue.';
  const url = base + '/books/' + book.slug + '/';
  const cover = book.cover ? '../../' + book.cover.replace(/^\/+/, '') : '';
  const bloggerUrl = book.downloadPageUrl || book.downloadUrl || '';
  const schema = {'@context':'https://schema.org','@type':'Book','name':title,'author':{'@type':'Person','name':author},'inLanguage':book.language || 'Malayalam','genre':book.category || undefined,'url':url,'description':synopsis,'image':book.cover ? base + '/' + book.cover.replace(/^\/+/, '') : undefined};
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#191b1a"><title>${esc(title)} by ${esc(author)} | DLC Stories</title><meta name="description" content="${esc(synopsis.slice(0,155))}"><meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="${url}"><meta property="og:type" content="book"><meta property="og:site_name" content="DLC Stories"><meta property="og:title" content="${esc(title)} by ${esc(author)} | DLC Stories"><meta property="og:description" content="${esc(synopsis.slice(0,200))}"><meta property="og:url" content="${url}">${book.cover ? '<meta property="og:image" content="'+base+'/'+esc(book.cover)+'">' : ''}<meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify(schema)}</script><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap" rel="stylesheet"><link rel="stylesheet" href="../../styles.css"><style>.book-page{min-height:75vh;padding:65px 9%;display:grid;grid-template-columns:minmax(180px,300px) 1fr;gap:7%;align-items:center;background:#191b1a;color:#f4f0e7}.book-page img,.placeholder{width:100%;aspect-ratio:2/3;object-fit:cover}.placeholder{display:grid;place-content:center;background:#303632;color:#c5a66b;font:30px Georgia}.book-page h1{font:600 clamp(36px,5vw,62px)/1.1 'Playfair Display',serif}.author{color:#c5a66b}.synopsis{line-height:1.9;color:#c6c0b5;white-space:pre-wrap}.meta{color:#c5a66b;font-size:12px}.cta{display:inline-block;background:#c5a66b;color:#191b1a;padding:14px 20px;margin-top:18px}@media(max-width:650px){.book-page{grid-template-columns:1fr;padding:40px 7%}.book-page img,.placeholder{width:65%;margin:auto}.copy{text-align:center}.synopsis{text-align:left}}</style></head><body><header class="topbar"><a class="brand" href="../../"><span class="brand-mark">D</span><span>DLC <b>STORIES</b><small>A WORLD BEYOND WORDS</small></span></a><nav><a href="../../">Home</a><a href="../../#discover">Discover</a><a href="../../#originals">DLC Originals</a><a href="../../#authors">Authors</a></nav><a class="join" href="../../#discover">Explore stories ↗</a></header><main class="book-page">${cover ? '<img src="'+esc(cover)+'" alt="'+esc(title)+' book cover" fetchpriority="high">' : '<div class="placeholder">DLC<br>STORIES</div>'}<section class="copy"><p class="eyebrow">DLC STORIES · BOOK CATALOGUE</p><h1>${esc(title)}</h1><p class="author">By ${esc(author)}</p><p class="meta">${esc([book.category,book.language,book.format,book.status].filter(Boolean).join(' · '))}</p><p class="synopsis">${esc(synopsis)}</p>${bloggerUrl ? '<a class="cta" href="'+esc(bloggerUrl)+'" target="_blank" rel="noopener">Read / Download ↗</a>' : '<p class="synopsis">Reading and download details will be available when this title is published.</p>'}<p><a href="../../#discover">← Back to the DLC Stories library</a></p></section></main><footer><a class="brand footer-brand" href="../../"><span class="brand-mark">D</span><b>DLC STORIES</b></a><p>© DLC Stories. Stories beyond words.</p></footer></body></html>`;
  const dir = path.join('dist','books',book.slug);
  fs.mkdirSync(dir,{recursive:true});
  fs.writeFileSync(path.join(dir,'index.html'),html);
  urls.push(url);
}
const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.map(url=>'  <url><loc>'+url+'</loc></url>').join('\n') + '\n</urlset>\n';
fs.writeFileSync('dist/sitemap.xml',xml);
fs.writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml\n');
fs.writeFileSync('dist/.nojekyll','');
for (const file of ['index.html','styles.css','script.js','data/books.json']) {
  const dest = path.join('dist',file);
  fs.mkdirSync(path.dirname(dest),{recursive:true});
  fs.copyFileSync(file,dest);
}
if (fs.existsSync('assets')) fs.cpSync('assets','dist/assets',{recursive:true});
console.log('Generated '+(urls.length-1)+' book pages and sitemap.');
