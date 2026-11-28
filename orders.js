pages.orders=()=>{const o=load(KEY.orders,[]);
$('#main').innerHTML='<h1>My Orders</h1>'+(o.length?o.map(orderHTML).join(''):'<p class="empty">You have not placed any orders yet. <a href="books.html">Start shopping</a></p>')};
