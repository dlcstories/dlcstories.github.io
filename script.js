const library=document.getElementById('library');
const filters=[...document.querySelectorAll('.filter')];
const panel=document.getElementById('searchPanel');
const input=document.getElementById('searchInput');
let books=[];
const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function assetPath(path){if(!path)return '';const clean=String(path).replace(/^\/+/, '');return './'+clean;}
function posterMarkup(book,index){
 const cover=assetPath(book.cover);
 const classes=['poster-one','poster-two','poster-three','poster-four','poster-five','poster-six'];
 const poster=cover?`<a class="poster real-cover" href="./books/${encodeURIComponent(book.slug)}/" data-book="${escapeHTML(book.slug)}" aria-label="${escapeHTML(book.title)} by ${escapeHTML(book.author)}"><img src="${escapeHTML(cover)}" alt="${escapeHTML(book.title)} book cover" loading="lazy"></a>`:
 `<a class="poster ${classes[index%classes.length]}" href="#book-${encodeURIComponent(book.slug)}" data-book="${escapeHTML(book.slug)}" aria-label="${escapeHTML(book.title)} by ${escapeHTML(book.author)}"><span class="poster-tag">DLC STORIES</span><span class="poster-title">${escapeHTML(book.title)}</span><span class="poster-author">${escapeHTML(book.author)}</span><span class="poster-number">${String(index+1).padStart(2,'0')} / DLC</span></a>`;
 return `<article class="story-card" data-category="${escapeHTML(book.status||'Coming Soon')}" data-search="${escapeHTML([book.title,book.author,book.category,book.synopsis].join(' ').toLowerCase())}">${poster}<div class="card-meta"><div><h3>${escapeHTML(book.title)}</h3><p>${escapeHTML(book.author)}</p></div><span class="genre">${escapeHTML(book.status||'Coming Soon')}</span></div></article>`;
}
function renderFeatured(){
 const section=document.getElementById('featuredSpotlight');
 if(!section)return;
 // Use the first featured item so the homepage always has one clear spotlight.
 const book=books.find(item=>item.featured===true);
 if(!book){section.hidden=true;return;}
 section.hidden=false;
 const cover=document.getElementById('featuredCover');
 cover.innerHTML=book.cover
  ? `<img src="${escapeHTML(assetPath(book.cover))}" alt="${escapeHTML(book.title)} book cover">`
  : `<div class="featured-placeholder"><span>DLC STORIES</span><strong>${escapeHTML(book.title)}</strong><small>${escapeHTML(book.author)}</small></div>`;
 document.getElementById('featuredCategory').textContent=[book.category,book.language].filter(Boolean).join(' · ');
 document.getElementById('featuredTitle').textContent=book.title;
 document.getElementById('featuredAuthor').textContent='By '+book.author;
 document.getElementById('featuredDescription').textContent=book.synopsis||'Discover this story from the DLC Stories library.';
 const file=assetPath(book.downloadFile);
 const pageUrl=book.downloadPageUrl||'';
 const url=pageUrl||book.downloadUrl||file;
 const isDirectFile=!pageUrl&&!book.downloadUrl&&!!file;
 document.getElementById('featuredActions').innerHTML=`<button class="primary" type="button" id="featuredExplore">Explore this book <span>↗</span></button>`+
  (url?`<a class="featured-download" href="${escapeHTML(url)}" ${isDirectFile?'download':''} target="_blank" rel="noopener">${pageUrl?'Open download page':'Download '+escapeHTML(book.format||'Book')} ↓</a>`:'');
 document.getElementById('featuredExplore').addEventListener('click',()=>{window.location.href='./books/'+encodeURIComponent(book.slug)+'/';});
}
function renderBooks(){
 renderFeatured();
 library.innerHTML=books.length?books.map(posterMarkup).join(''):'<p class="library-note">No books have been added yet.</p>';
 // Book cards use real static URLs so search engines and visitors can open each book page directly.
 applyFilters();
 initScrollReveals();
}
function initScrollReveals(){
 const targets=[...document.querySelectorAll('.section-head,.story-card,.authors>div,.authors-desc,.featured-panel,.community-banner,.site-footer .footer-main > *')];
 if(!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 document.documentElement.classList.add('reveal-ready');
 targets.forEach(el=>el.classList.add('reveal-item'));
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}});
 },{threshold:0.08,rootMargin:'0px 0px -28px 0px'});
 targets.forEach(el=>observer.observe(el));
}
function renderSearchResults(){
 const box=document.getElementById('searchResults');
 if(!box)return;
 const q=(input?.value||'').trim().toLowerCase();
 if(!q){box.innerHTML='';box.classList.remove('has-results');return;}
 const matches=books.filter(book=>[book.title,book.author,book.category,book.synopsis].filter(Boolean).join(' ').toLowerCase().includes(q)).slice(0,6);
 box.classList.add('has-results');
 box.innerHTML=matches.length?matches.map(book=>`<a class="search-result" href="./books/${encodeURIComponent(book.slug)}/"><span class="search-result-cover">${book.cover?`<img src="${escapeHTML(assetPath(book.cover))}" alt="">`:'DLC'}</span><span class="search-result-copy"><strong>${escapeHTML(book.title)}</strong><small>${escapeHTML(book.author)} · ${escapeHTML(book.category||'Book')}</small></span><span class="search-result-arrow">↗</span></a>`).join(''):'<p class="search-empty">No stories found. Try another title or author.</p>';
}
function applyFilters(){const selected=document.querySelector('.filter.active')?.dataset.filter||'All';const q=(input?.value||'').trim().toLowerCase();library.querySelectorAll('.story-card').forEach(card=>{const matchesFilter=selected==='All'||card.dataset.category===selected;const matchesSearch=!q||card.dataset.search.includes(q);card.hidden=!(matchesFilter&&matchesSearch);});renderSearchResults();}
function showBook(slug){const book=books.find(item=>item.slug===slug);if(!book)return;document.getElementById('dialogTitle').textContent=book.title;document.getElementById('dialogAuthor').textContent='By '+book.author;document.getElementById('dialogDescription').textContent=book.synopsis||'More details about this book will be added soon.';document.getElementById('dialogExtra').textContent=[book.category,book.language,book.format].filter(Boolean).join(' · ');const cover=document.getElementById('dialogCover');cover.innerHTML=book.cover?`<img src="${escapeHTML(assetPath(book.cover))}" alt="${escapeHTML(book.title)} cover">`:`<div class="dialog-placeholder">DLC<br>STORIES</div>`;const actions=document.getElementById('dialogActions');const file=assetPath(book.downloadFile);const pageUrl=book.downloadPageUrl||'';const url=pageUrl||book.downloadUrl||file;const isDirectFile=!pageUrl&&!book.downloadUrl&&!!file;actions.innerHTML=url?`<a class="primary" href="${escapeHTML(url)}" ${isDirectFile?'download':''} target="_blank" rel="noopener">${pageUrl?'Open download page':'Download '+escapeHTML(book.format||'Book')} ↗</a>`:`<span class="dialog-status">${escapeHTML(book.status==='Available'?'Download link will be added shortly':'Download coming soon')}</span>`;document.getElementById('bookDialog').showModal();}
filters.forEach(button=>button.addEventListener('click',()=>{filters.forEach(x=>x.classList.remove('active'));button.classList.add('active');applyFilters();}));
document.getElementById('searchToggle').addEventListener('click',()=>{panel.classList.add('open');input.focus();});
document.getElementById('searchClose').addEventListener('click',()=>{panel.classList.remove('open');input.value='';applyFilters();});
input.addEventListener('input',applyFilters);
document.getElementById('menuToggle').addEventListener('click',()=>document.querySelector('.topbar nav').classList.toggle('show'));
const dialogClose=document.getElementById('dialogClose');
if(dialogClose) dialogClose.addEventListener('click',()=>document.getElementById('bookDialog')?.close());
const bookDialog=document.getElementById('bookDialog');
if(bookDialog) bookDialog.addEventListener('click',event=>{if(event.target===event.currentTarget)event.currentTarget.close();});
fetch('./data/books.json').then(response=>{if(!response.ok)throw new Error('Could not load data/books.json');return response.json();}).then(data=>{books=Array.isArray(data)?data:[];renderBooks();}).catch(error=>{console.error(error);library.innerHTML='<p class="library-note">The library could not be loaded. Please check data/books.json.</p>';});
