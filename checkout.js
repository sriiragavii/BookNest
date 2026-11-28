pages.checkout=()=>{const l=cartItems();
if(!l.length){$('#main').innerHTML='<h1>Checkout</h1><p class="empty">Your cart is empty. <a href="books.html">Browse books</a></p>';return}
const sub=subtotal(l),sh=shipping(sub),tot=sub+sh;
const F=[['name','Full name','text'],['email','Email address','email'],['phone','Phone number (10 digits)','tel'],['address','Delivery address','text'],['city','City','text'],['state','State','text'],['pin','PIN code (6 digits)','text']];
$('#main').innerHTML=`<h1>Checkout</h1><div class="two"><form id="cf" novalidate class="box">${F.map(f=>`<label>${f[1]}<input name="${f[0]}" type="${f[2]}"><small class="err" data-for="${f[0]}"></small></label>`).join('')}<fieldset><legend>Payment (demo only, no real money)</legend><label><input type="radio" name="pay" value="Cash on Delivery" checked style="width:auto"> Cash on Delivery</label><label><input type="radio" name="pay" value="Demo Payment" style="width:auto"> Demo Payment</label></fieldset><button class="btn">Place Order</button></form><aside class="box"><h3>Your Books</h3>${l.map(i=>`<p>${esc(i.b.title)} × ${i.qty}: <b>${money(i.b.price*i.qty)}</b></p>`).join('')}<p>Subtotal: ${money(sub)}</p><p>Delivery: ${sh?money(sh):'FREE'}</p><p class="tot">Total: ${money(tot)}</p></aside></div>`;
const R={name:v=>v.length>=2||'Enter your full name',email:v=>/^\S+@\S+\.\S+$/.test(v)||'Enter a valid email address',phone:v=>/^[6-9]\d{9}$/.test(v)||'Enter a valid 10-digit mobile number',address:v=>v.length>=5||'Enter your delivery address',city:v=>v.length>=2||'Enter your city',state:v=>v.length>=2||'Enter your state',pin:v=>/^\d{6}$/.test(v)||'Enter a valid 6-digit PIN code'};
$('#cf').onsubmit=e=>{e.preventDefault();const el=e.target.elements,d={};let ok=true;
Object.keys(R).forEach(k=>{d[k]=el[k].value.trim();const r=R[k](d[k]);$('[data-for='+k+']').textContent=r===true?'':r;if(r!==true)ok=false});
if(!ok)return toast('Please fix the highlighted fields');
const books=getBooks(),cur=cartItems();
for(const i of cur){if(i.qty>i.b.stock)return toast('Not enough stock for '+i.b.title)}
cur.forEach(i=>{books.find(b=>b.id===i.b.id).stock-=i.qty});
const order={id:'BN'+Date.now().toString(36).toUpperCase()+Math.floor(10+Math.random()*90),date:new Date().toISOString(),status:'Placed',payment:el.pay.value,customer:d,items:cur.map(i=>({title:i.b.title,price:i.b.price,qty:i.qty})),subtotal:sub,delivery:sh,total:tot};
const o=load(KEY.orders,[]);o.unshift(order);save(KEY.orders,o);save(KEY.books,books);save(KEY.cart,[]);badges();
$('#main').innerHTML=`<div class="box center"><h1>🎉 Order Placed Successfully!</h1><p>Thank you, ${esc(d.name)}. Your order ID is <b>${order.id}</b>.</p>${orderHTML(order)}<a class="btn" href="orders.html">View My Orders</a> <a class="btn ghost" href="books.html">Continue Shopping</a></div>`;scrollTo(0,0)}};
