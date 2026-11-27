const menuItems = [
 {id:1,name:"Crispy Paneer Bites",category:"starters",price:249,tag:"Popular",desc:"Golden paneer, a gentle spice kick, mint dip.",img:"https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=700&q=80"},
 {id:2,name:"Tandoori Chicken",category:"starters",price:329,tag:"Chef's pick",desc:"Smoky, tender chicken with our signature marinade.",img:"https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=700&q=80"},
 {id:3,name:"Soulful Veg Biryani",category:"mains",price:299,tag:"Vegetarian",desc:"Fragrant rice, garden vegetables and warming spices.",img:"https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=700&q=80"},
 {id:4,name:"Chicken Dum Biryani",category:"mains",price:369,tag:"Best seller",desc:"Aromatic dum-cooked biryani with tender chicken.",img:"https://images.unsplash.com/photo-1563379091339-03246963d96?auto=format&fit=crop&w=700&q=80"},
 {id:5,name:"Chocolate Brownie",category:"desserts",price:189,tag:"Sweet ending",desc:"Warm chocolate brownie with a rich, fudgy centre.",img:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80"},
 {id:6,name:"Mango Cooler",category:"drinks",price:149,tag:"Refreshing",desc:"A chilled mango drink with a bright, fruity finish.",img:"https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=700&q=80"}
];
let cart = {};
const menuGrid=document.getElementById("menuGrid");
const cartPanel=document.getElementById("cartPanel");
const cartOverlay=document.getElementById("cartOverlay");
const toastEl=document.getElementById("toast");
function formatPrice(n){return "₹"+n.toLocaleString("en-IN")}
function renderMenu(category="all"){
 const list=category==="all"?menuItems:menuItems.filter(item=>item.category===category);
 menuGrid.innerHTML=list.map(item=>`<article class="menu-card"><div class="menu-image"><img loading="lazy" src="${item.img}" alt="${item.name}"><span class="tag">${item.tag}</span></div><div class="menu-info"><h3>${item.name}</h3><p>${item.desc}</p><div class="menu-footer"><span class="price">${formatPrice(item.price)}</span><button class="add-btn" aria-label="Add ${item.name} to order" data-add="${item.id}">+</button></div></div></article>`).join("");
}
renderMenu();
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest(".filter");if(!b)return;document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderMenu(b.dataset.category)});
menuGrid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const id=Number(b.dataset.add);cart[id]=(cart[id]||0)+1;renderCart();showToast(`${menuItems.find(x=>x.id===id).name} added to your order`)});
function renderCart(){
 const entries=Object.entries(cart).filter(([,qty])=>qty>0);
 const qty=entries.reduce((sum,[,q])=>sum+q,0);
 document.getElementById("cartCount").textContent=qty;
 if(!entries.length){document.getElementById("cartItems").innerHTML='<div class="empty-cart">Your cart is waiting for something delicious. 🍽️</div>'}
 else document.getElementById("cartItems").innerHTML=entries.map(([id,q])=>{const item=menuItems.find(x=>x.id===Number(id));return `<div class="cart-item"><img src="${item.img}" alt=""><div><h4>${item.name}</h4><p>${formatPrice(item.price)} each</p><div class="qty-controls"><button data-qty="${id}" data-delta="-1">−</button><span>${q}</span><button data-qty="${id}" data-delta="1">+</button></div></div><strong>${formatPrice(item.price*q)}</strong></div>`}).join("");
 const total=entries.reduce((sum,[id,q])=>sum+menuItems.find(x=>x.id===Number(id)).price*q,0);
 document.getElementById("cartTotal").textContent=formatPrice(total);
}
document.getElementById("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-qty]");if(!b)return;const id=Number(b.dataset.qty);cart[id]=(cart[id]||0)+Number(b.dataset.delta);if(cart[id]<=0)delete cart[id];renderCart()});
function openCart(){cartPanel.classList.add("open");cartOverlay.classList.add("open");cartPanel.setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}
function closeCart(){cartPanel.classList.remove("open");cartOverlay.classList.remove("open");cartPanel.setAttribute("aria-hidden","true");document.body.style.overflow=""}
document.getElementById("cartOpen").addEventListener("click",openCart);document.getElementById("cartClose").addEventListener("click",closeCart);cartOverlay.addEventListener("click",closeCart);
document.getElementById("checkoutBtn").addEventListener("click",()=>{if(!Object.keys(cart).length){showToast("Add a dish to your order first!");return}showToast("Demo checkout — thanks for exploring!");});
function showToast(message){toastEl.textContent=message;toastEl.classList.add("show");clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>toastEl.classList.remove("show"),2600)}
document.getElementById("reservationForm").addEventListener("submit",e=>{e.preventDefault();const fd=new FormData(e.target);showToast(`Thanks, ${fd.get("name")}! Reservation request demo received.`);e.target.reset()});
document.getElementById("newsletterForm").addEventListener("submit",e=>{e.preventDefault();showToast("Thanks for joining our demo newsletter!");e.target.reset()});
const dateInput=document.querySelector('input[name="date"]');dateInput.min=new Date().toISOString().split("T")[0];
const toggle=document.getElementById("menuToggle"),nav=document.getElementById("nav");
toggle.addEventListener("click",()=>{const opened=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",opened);toggle.textContent=opened?"×":"☰"});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.textContent="☰"}));
const observer=new IntersectionObserver(items=>items.forEach(item=>{if(item.isIntersecting){item.target.classList.add("visible");observer.unobserve(item.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
renderCart();
