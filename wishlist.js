pages.wish=()=>{const draw=()=>{const l=getWish().map(findBook).filter(Boolean);badges();
$('#main').innerHTML='<h1>My Wishlist</h1>'+(l.length?`<div class="grid">${l.map(b=>`<div>${card(b)}<button class="wide" data-act="move" data-id="${b.id}" ${b.stock?'':'disabled'}>Move to Cart</button></div>`).join('')}</div>`:'<p class="empty">Your wishlist is empty. <a href="books.html">Discover books</a></p>')};
actions.move=id=>{if(addToCart(id))save(KEY.wish,getWish().filter(x=>x!==id))};window.refresh=draw;draw()};
