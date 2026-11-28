const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'₹'+Number(n).toLocaleString('en-IN');
const param=k=>new URLSearchParams(location.search).get(k)||'';
const ST=['Placed','Processing','Shipped','Delivered','Cancelled'];
const findBook=id=>getBooks().find(b=>b.id==id);
const getCart=()=>load(KEY.cart,[]),getWish=()=>load(KEY.wish,[]);
const cats=()=>[...new Set(getBooks().map(b=>b.category))];
const cartItems=()=>getCart().map(i=>({b:findBook(i.id),qty:i.qty})).filter(i=>i.b);
const subtotal=l=>l.reduce((s,i)=>s+i.b.price*i.qty,0);
const shipping=s=>s===0||s>=500?0:49;
const stars=r=>'★'.repeat(Math.round(r))+'☆'.repeat(5-Math.round(r))+' '+r;
const pages={},actions={};
function cv(b){const h=(b.id*47)%360,ls=[];let l='';b.title.split(' ').forEach(w=>{if((l+' '+w).length>14&&l){ls.push(l);l=w}else l=(l+' '+w).trim()});ls.push(l);
const t=ls.slice(0,4).map((s,i)=>`<text x="100" y="${90+i*26}" text-anchor="middle" font-size="20" fill="#fff" font-family="Georgia,serif">${esc(s)}</text>`).join('');
return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 300"><rect width="200" height="300" fill="hsl(${h},45%,30%)"/><rect x="12" y="12" width="176" height="276" fill="none" stroke="#fff" stroke-opacity=".5"/>${t}<text x="100" y="270" text-anchor="middle" font-size="12" fill="#fff" font-family="Arial">${esc(b.author)}</text></svg>`)}
const fb=(im,id)=>{im.onerror=null;im.src=cv(findBook(id))};
const img=(b,c='')=>`<img class="${c}" src="${esc(b.image||cv(b))}" alt="${esc(b.title)}" onerror="fb(this,${b.id})">`;
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('show'),2000)}
function addToCart(id,q=1){const b=findBook(id);if(!b||b.stock<1){toast('Out of stock');return false}const c=getCart(),i=c.find(x=>x.id==id),n=(i?i.qty:0)+q;
if(n>b.stock){toast('Only '+b.stock+' in stock');return false}i?i.qty=n:c.push({id:b.id,qty:q});save(KEY.cart,c);badges();toast('Added to cart');return true}
function toggleWish(id){let w=getWish();const has=w.includes(id);w=has?w.filter(x=>x!==id):[...w,id];save(KEY.wish,w);badges();toast(has?'Removed from wishlist':'Added to wishlist')}
function badges(){$('#cc').textContent=getCart().reduce((s,i)=>s+i.qty,0);$('#wc').textContent=getWish().length}
function card(b){const w=getWish().includes(b.id);return `<article class="card"><a href="book-details.html?id=${b.id}">${img(b)}</a><h3>${esc(b.title)}</h3><p class="au">${esc(b.author)}</p><p>${stars(b.rating)}</p><p><b>${money(b.price)}</b></p><p class="${b.stock?'in':'out'}">${b.stock?'In stock':'Out of stock'}</p><div class="row"><button data-act="cart" data-id="${b.id}" ${b.stock?'':'disabled'}>Add to Cart</button><button class="ghost" data-act="wish" data-id="${b.id}" title="Wishlist">${w?'♥':'♡'}</button></div></article>`}
const orderHTML=o=>`<div class="order"><p><b>${esc(o.id)}</b> · ${new Date(o.date).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})} · <span class="tag">${esc(o.status)}</span></p>${o.items.map(i=>`<p>${esc(i.title)} × ${i.qty} — ${money(i.price*i.qty)}</p>`).join('')}<p>Ship to: ${esc(o.customer.name)}, ${esc(o.customer.city)} · Payment: ${esc(o.payment)}</p><p>Delivery: ${money(o.delivery)}</p><p class="tot">Total: ${money(o.total)}</p></div>`;
function layout(){$('#app').innerHTML=`<header><a class="logo" href="index.html">📖 BookNest</a><form id="sf" class="sf"><input id="hq" placeholder="Search title, author, category" aria-label="Search books"><button>Search</button></form><nav><a href="index.html">Home</a><a href="books.html">Books</a><a href="index.html#categories">Categories</a><a href="wishlist.html">Wishlist (<span id="wc">0</span>)</a><a href="cart.html">Cart (<span id="cc">0</span>)</a><a href="orders.html">My Orders</a><a href="admin.html">Admin</a></nav></header><main id="main"></main><footer><div><b>BookNest</b><p>12 College Road, Madurai, Tamil Nadu 625001<br>hello@booknest.example<br>+91 98765 43210</p></div><div><b>Useful Links</b><a href="books.html">All Books</a><a href="orders.html">Track Orders</a><a href="cart.html">Your Cart</a></div><div>© 2026 BookNest – college mini-project</div></footer><div id="toast"></div>`;
$('#sf').onsubmit=e=>{e.preventDefault();location.href='books.html?q='+encodeURIComponent($('#hq').value.trim())};badges()}
actions.cart=id=>addToCart(id);actions.wish=id=>toggleWish(id);
document.addEventListener('click',e=>{const t=e.target.closest('[data-act]');if(!t)return;const f=actions[t.dataset.act];if(f)f(Number(t.dataset.id),t);if(typeof window.refresh==='function')window.refresh()});
document.addEventListener('submit',e=>{if(e.target.id!=='nl')return;e.preventDefault();const v=$('#ne').value.trim();if(!/^\S+@\S+\.\S+$/.test(v))return toast('Enter a valid email address');const s=load('bn_news',[]);if(!s.includes(v))s.push(v);save('bn_news',s);e.target.reset();toast('Thanks for subscribing!')});
pages.home=()=>{const draw=()=>{const b=getBooks(),top=[...b].sort((x,y)=>y.rating-x.rating),g=a=>`<div class="grid">${a.slice(0,4).map(card).join('')}</div>`;
$('#main').innerHTML=`<section class="hero"><div><h1>Find your next favourite book</h1><p>Stories, ideas and knowledge delivered to your door across India.</p><a class="btn" href="books.html">Shop Now</a></div><img src="${cv({id:14,title:'Welcome to BookNest',author:'Read more, worry less'})}" alt="BookNest illustration"></section>
<h2 id="categories">Browse Categories</h2><div class="chips">${cats().map(c=>`<a href="books.html?cat=${encodeURIComponent(c)}">${esc(c)}</a>`).join('')}</div>
<h2>Featured Books</h2>${g(top)}<h2>Bestselling Books</h2>${g(top.slice(4))}<h2>New Arrivals</h2>${g([...b].reverse())}
<div class="offer"><h2>Special Offers</h2><p>Free delivery on orders of ₹500 and above. Just ₹49 delivery below that.</p></div>
<div class="news"><h2>Join our Newsletter</h2><p>New arrivals and offers in your inbox.</p><form id="nl" novalidate><input id="ne" type="email" placeholder="you@example.com" aria-label="Email"><button>Subscribe</button></form></div>`};
window.refresh=draw;draw();if(location.hash)setTimeout(()=>{const t=$(location.hash);t&&t.scrollIntoView()},50)};
pages.catalog=()=>{$('#main').innerHTML=`<h1>Books</h1><div class="bar"><input id="q" placeholder="Search by title, author or category" value="${esc(param('q'))}"><select id="cat"><option value="">All categories</option>${cats().map(c=>`<option ${c===param('cat')?'selected':''}>${esc(c)}</option>`).join('')}</select><select id="so"><option value="">Sort by</option><option value="pa">Price: low to high</option><option value="pd">Price: high to low</option><option value="r">Rating</option></select></div><div id="res" class="grid"></div>`;
const draw=()=>{const q=$('#q').value.toLowerCase().trim(),c=$('#cat').value,s=$('#so').value,l=getBooks().filter(b=>(!c||b.category===c)&&(!q||[b.title,b.author,b.category].some(x=>x.toLowerCase().includes(q))));
if(s==='pa')l.sort((a,b)=>a.price-b.price);if(s==='pd')l.sort((a,b)=>b.price-a.price);if(s==='r')l.sort((a,b)=>b.rating-a.rating);
$('#res').innerHTML=l.length?l.map(card).join(''):'<p class="empty full">No books found. Try a different search or category.</p>'};
['q','cat','so'].forEach(i=>$('#'+i).addEventListener('input',draw));window.refresh=draw;draw()};
pages.details=()=>{const draw=()=>{const b=findBook(param('id'));if(!b){$('#main').innerHTML='<p class="empty">Book not found. <a href="books.html">Browse all books</a></p>';return}
const w=getWish().includes(b.id),q=$('#qty')?Number($('#qty').value):1;
$('#main').innerHTML=`<div class="detail">${img(b)}<div><h1>${esc(b.title)}</h1><p>by <b>${esc(b.author)}</b></p><p>${stars(b.rating)}</p><p>Category: ${esc(b.category)}</p><p class="big">${money(b.price)}</p><p class="${b.stock?'in':'out'}">${b.stock?'In stock ('+b.stock+' available)':'Out of stock'}</p><p>${esc(b.description)}</p><label>Quantity<input id="qty" type="number" min="1" max="${b.stock}" value="${q>=1?q:1}" style="width:100px"></label><br><div class="row"><button data-act="dcart" data-id="${b.id}" ${b.stock?'':'disabled'}>Add to Cart</button><button class="ghost" data-act="wish" data-id="${b.id}">${w?'♥ In Wishlist':'♡ Add to Wishlist'}</button></div></div></div>`};
actions.dcart=id=>{const q=parseInt($('#qty').value,10);if(!(q>=1))return toast('Enter a valid quantity');addToCart(id,q)};window.refresh=draw;draw()};
document.addEventListener('DOMContentLoaded',()=>{layout();const p=pages[document.body.dataset.page];if(p)p()});
