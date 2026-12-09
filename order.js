const menuItems=[
{id:"mokkajona-vada",name:"Mokkajona Vada",category:"Starters",price:6.99,veg:true,description:"Crisp corn fritters with Andhra spices.",image:"https://b.zmtcdn.com/data/pictures/chains/9/22723769/2fd1fa60d5d77adcd6cd14f99b7f0dad.jpg"},
{id:"puttagodugulu",name:"Puttagodugulu Miriyalu Vepudu",category:"Starters",price:7.99,veg:true,description:"Mushrooms tossed with pepper and garlic.",image:"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Cc_fit/FOOD_CATALOG/IMAGES/CMS/2025/10/7/f27006ea-2afd-4422-930d-396e00040874_beb733e4-0990-4fdd-b684-8f995b022bf4.jpg"},
{id:"paneer-pakoda",name:"Pandumirchi Paneer Pakoda",category:"Starters",price:8.49,veg:true,description:"Paneer fritters with a chilli-spiced coating.",image:"https://simplysouthindia.web.app/images/Gallery/simply-south-menu-item-2.jpg"},
{id:"gobi-65",name:"Kadak Gobi 65",category:"Starters",price:8.49,veg:true,description:"Crispy cauliflower tossed with spices.",image:"https://simplysouthindia.web.app/images/Gallery/simply-south-menu-item-2.jpg"},
{id:"gongura-paneer",name:"Gongura Paneer Vepudu",category:"Starters",price:9.49,veg:true,description:"Paneer tossed with tangy gongura.",image:"https://simplysouthindia.web.app/images/Gallery/simply-south-menu-item-2.jpg"},
{id:"south-lollipop",name:"South Singaria Lollipop",category:"Starters",price:7.99,veg:false,description:"A popular Andhra-style chicken starter.",image:"https://tikkahousetx.com/pluto-images/funnel/images/e402c280-88e9-470b-9dd9-eb7081970fd9?fit=cover&w=810"},
{id:"ulli-karam-vankaya",name:"Ulli Karam Vankaya",category:"Curries",price:9.49,veg:true,description:"Aubergine cooked with onion and spice.",image:"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Cc_fit/FOOD_CATALOG/IMAGES/CMS/2025/10/7/f27006ea-2afd-4422-930d-396e00040874_beb733e4-0990-4fdd-b684-8f995b022bf4.jpg"},
{id:"nizami-handi",name:"Nizami Handi",category:"Curries",price:8.99,veg:true,description:"A hearty vegetable curry.",image:"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Cc_fit/FOOD_CATALOG/IMAGES/CMS/2025/10/7/f27006ea-2afd-4422-930d-396e00040874_beb733e4-0990-4fdd-b684-8f995b022bf4.jpg"},
{id:"andhra-chicken-curry",name:"Andhra Chicken Curry",category:"Curries",price:8.49,veg:false,description:"Chicken simmered in Andhra spices.",image:"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Cc_fit/FOOD_CATALOG/IMAGES/CMS/2025/10/7/f27006ea-2afd-4422-930d-396e00040874_beb733e4-0990-4fdd-b684-8f995b022bf4.jpg"},
{id:"chettinadu-curry",name:"Chettinadu Chicken Curry",category:"Curries",price:9.99,veg:false,description:"Chicken curry with a bold spice blend.",image:"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Cc_fit/FOOD_CATALOG/IMAGES/CMS/2025/10/7/f27006ea-2afd-4422-930d-396e00040874_beb733e4-0990-4fdd-b684-8f995b022bf4.jpg"},
{id:"miryala-mamsam",name:"Miryala Mamsam Kura",category:"Curries",price:9.99,veg:false,description:"Lamb curry with pepper and regional spices.",image:"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Cc_fit/FOOD_CATALOG/IMAGES/CMS/2025/10/7/f27006ea-2afd-4422-930d-396e00040874_beb733e4-0990-4fdd-b684-8f995b022bf4.jpg"},
{id:"chicken-dum-biryani",name:"Hyderabadi Chicken Dum Biryani",category:"Biryanis",price:9.99,veg:false,description:"Fragrant dum-cooked basmati rice and chicken.",image:"https://tikkahousetx.com/pluto-images/funnel/images/e402c280-88e9-470b-9dd9-eb7081970fd9?fit=cover&w=810"},
{id:"chicken-fry-biryani",name:"Andhra Chicken Fry Piece Biryani",category:"Biryanis",price:10.49,veg:false,description:"Biryani rice topped with Andhra-style fried chicken.",image:"https://tikkahousetx.com/pluto-images/funnel/images/e402c280-88e9-470b-9dd9-eb7081970fd9?fit=cover&w=810"},
{id:"gongura-mushroom-biryani",name:"Gongura Mushroom Biryani",category:"Biryanis",price:10.29,veg:true,description:"Mushrooms and tangy gongura with fragrant rice.",image:"https://simplysouthindia.web.app/images/Gallery/simply-south-menu-item-2.jpg"},
{id:"gongura-mutton-biryani",name:"Gongura Mutton Biryani",category:"Biryanis",price:12.99,veg:false,description:"Mutton biryani with a tangy gongura flavour.",image:"https://tikkahousetx.com/pluto-images/funnel/images/e402c280-88e9-470b-9dd9-eb7081970fd9?fit=cover&w=810"},
{id:"raju-kodi-pulao",name:"Raju Gari Kodi Pulao",category:"Biryanis",price:12.99,veg:false,description:"Chicken pulao with rich Andhra spices.",image:"https://tikkahousetx.com/pluto-images/funnel/images/e402c280-88e9-470b-9dd9-eb7081970fd9?fit=cover&w=810"},
{id:"masala-dosa",name:"Masala Dosa",category:"Tiffins",price:6.49,veg:true,description:"Crisp dosa with potato masala, sambar and chutney.",image:"https://jaiindiankitchen.com/media/products/masala-dosa-jai-indian-kitchen.jpeg"},
{id:"idli-vada",name:"Idli & Vada",category:"Tiffins",price:5.49,veg:true,description:"Soft idlis and crisp vada with sambar and chutney.",image:"https://b.zmtcdn.com/data/pictures/chains/9/22723769/2fd1fa60d5d77adcd6cd14f99b7f0dad.jpg"},
{id:"guthi-vankaya-pulao",name:"Guthi Vankaya Pulao",category:"Tiffins",price:9.49,veg:true,description:"Aromatic rice with spiced aubergine.",image:"https://simplysouthindia.web.app/images/Gallery/simply-south-menu-item-2.jpg"},
{id:"garlic-naan",name:"Garlic Naan",category:"Breads",price:3.79,veg:true,description:"Soft naan finished with garlic.",image:"https://jaiindiankitchen.com/media/products/masala-dosa-jai-indian-kitchen.jpeg"},
{id:"tandoori-roti",name:"Tandoori Roti",category:"Breads",price:2.99,veg:true,description:"Traditional tandoor-baked flatbread.",image:"https://jaiindiankitchen.com/media/products/masala-dosa-jai-indian-kitchen.jpeg"},
{id:"rose-milk",name:"Rajahmundry Rose Milk",category:"Drinks",price:5.99,veg:true,description:"Chilled rose milk.",image:"https://simplysouthindia.web.app/images/Gallery/simply-south-menu-item-2.jpg"},
{id:"thums-up",name:"Thums Up",category:"Drinks",price:2.49,veg:true,description:"Chilled soft drink.",image:"https://simplysouthindia.web.app/images/Gallery/simply-south-menu-item-2.jpg"}
];
const CART_KEY="andhraDemoStoreCartV2";
const money=n=>"£"+Number(n).toFixed(2);
const $=id=>document.getElementById(id);
const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let cart=[];
try{const raw=JSON.parse(localStorage.getItem(CART_KEY)||"[]");if(Array.isArray(raw))cart=raw.filter(row=>menuItems.some(d=>d.id===row.id)&&Number.isInteger(row.qty)&&row.qty>0)}catch(e){cart=[]}
let service="Delivery",category="All",search="",scheduleDay="Today",scheduleSlot="12:00 PM – 12:15 PM",scheduled=false,address={},notes="",toastTimer;
const subtotal=()=>cart.reduce((total,row)=>{const item=menuItems.find(d=>d.id===row.id);return total+(item?item.price*row.qty:0)},0);
const count=()=>cart.reduce((n,row)=>n+row.qty,0);
function saveCart(){try{localStorage.setItem(CART_KEY,JSON.stringify(cart))}catch(e){}renderBasket();updateCartBadges()}
function updateCartBadges(){
 $("headerCount").textContent=String(count());
 $("barCount").textContent=count()+" item"+(count()===1?"":"s");
 $("barSubtotal").textContent=money(subtotal());
 $("menuCartBar").hidden=count()===0||!$("menuView").classList.contains("active");
}
function showToast(message){const el=$("toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2200)}
function setView(id){
 document.querySelectorAll(".view").forEach(view=>view.classList.toggle("active",view.id===id));
 updateCartBadges();window.scrollTo({top:0,behavior:"smooth"});
 if(id==="basketView")renderBasket();
 if(id==="checkoutView")renderCheckout();
}
function setService(value){
 service=value;
 document.querySelectorAll("[data-service]").forEach(button=>button.classList.toggle("selected",button.dataset.service===service));
 const isPickup=service==="Pickup";
 ["deliverySub","basketDeliverySub"].forEach(id=>$(id).textContent=isPickup?"Switch to delivery":"Check availability");
 ["pickupSub","basketPickupSub"].forEach(id=>$(id).textContent=isPickup?"Choose a time":"Switch to pickup");
 $("serviceEstimateLabel").textContent=service;
 $("addressTitle").textContent=isPickup?"Customer details":"Add address";
 $("addressSummary").textContent=isPickup?"Name, email and phone number":(address.full||"Name, phone and delivery address");
 updateCartBadges();
}
function renderMenu(){
 const visible=menuItems.filter(item=>(category==="All"||item.category===category)&&(!search||(item.name+" "+item.description).toLowerCase().includes(search)));
 const groups={};visible.forEach(item=>(groups[item.category]??=[]).push(item));
 const results=$("menuResults");
 if(!visible.length){results.innerHTML='<div class="menu-empty">No dishes found. Try another search or category.</div>';return}
 results.innerHTML=Object.entries(groups).map(([group,items])=>`
 <section class="menu-group"><button class="menu-group-heading" type="button" data-collapse="${escapeHtml(group)}"><span>${escapeHtml(group)}</span><span>⌃</span></button>
 <div class="menu-group-content" data-group-content="${escapeHtml(group)}">${items.map(item=>`
 <article class="dish-card">
 <div class="dish-copy"><span class="food-marker ${item.veg?"":"nonveg"}">${item.veg?"VEGETARIAN":"NON-VEGETARIAN"}</span><h3>${escapeHtml(item.name)}</h3><p>${escapeHtml(item.description)}</p><span class="dish-price">${money(item.price)}</span></div>
 <div class="dish-picture"><img loading="lazy" src="${item.image}" alt="${escapeHtml(item.name)}"><button class="add-dish" type="button" data-add="${item.id}" aria-label="Add ${escapeHtml(item.name)}">+</button></div>
 </article>`).join("")}</div></section>`).join("");
}
function renderBasket(){
 const host=$("basketItems");
 if(!cart.length){host.innerHTML='<div class="basket-empty"><div style="font-size:42px">🛍</div><strong>Your basket is empty</strong><p>Add your favourite Andhra dishes to get started.</p></div>'}
 else{host.innerHTML=cart.map(row=>{const item=menuItems.find(d=>d.id===row.id);return item?`
 <article class="basket-row"><img src="${item.image}" alt="${escapeHtml(item.name)}">
 <div><div class="basket-item-name">${escapeHtml(item.name)}</div><div class="basket-item-price">${money(item.price*row.qty)}</div><button class="remove-item" data-remove="${item.id}">Remove</button></div>
 <div class="qty-controls"><button data-qty="-1" data-id="${item.id}" aria-label="Decrease quantity">−</button><span>${row.qty}</span><button data-qty="1" data-id="${item.id}" aria-label="Increase quantity">+</button></div></article>`:''}).join("")}
 $("basketSubtotal").textContent=money(subtotal());$("basketTotal").textContent=money(subtotal());
}
function addItem(id){
 const item=menuItems.find(d=>d.id===id);if(!item)return;
 const row=cart.find(x=>x.id===id);if(row)row.qty++;else cart.push({id,qty:1});
 saveCart();showToast(item.name+" added to basket");
}
function changeQty(id,delta){
 const row=cart.find(x=>x.id===id);if(!row)return;row.qty+=delta;if(row.qty<=0)cart=cart.filter(x=>x.id!==id);saveCart();
}
function updateScheduleText(){
 const text=scheduled?scheduleDay+" · "+scheduleSlot:"Select a time";
 $("scheduleSummary").textContent=text;$("scheduleCardText").textContent=text;
 $("estimateText").textContent=scheduled?scheduleDay+" at "+scheduleSlot:"Choose ASAP or a scheduled time";
}
function openModal(id){$(id).classList.add("open");$(id).setAttribute("aria-hidden","false");document.body.classList.add("modal-open")}
function closeModal(id){$(id).classList.remove("open");$(id).setAttribute("aria-hidden","true");if(!document.querySelector(".modal-screen.open"))document.body.classList.remove("modal-open")}
function openAddress(){
 $("addressModalTitle").textContent=service==="Pickup"?"Your customer details":"Change address";
 const delivery=service==="Delivery";
 $("postcode").required=delivery;$("street").required=delivery;$("city").required=delivery;
 if(address.first){$("firstName").value=address.first;$("lastName").value=address.last;$("email").value=address.email;$("phone").value=address.phone;$("postcode").value=address.postcode||"";$("building").value=address.building||"";$("street").value=address.street||"";$("city").value=address.city||""}
 openModal("addressModal");
}
function renderCheckout(){
 setService(service);
 $("addressTitle").textContent=service==="Pickup"?(address.first?address.full:"Add customer details"):(address.first?"Delivery address":"Add address");
 $("addressSummary").textContent=address.first?(address.phone||"Details saved"):"Name, phone and "+(service==="Pickup"?"contact details":"delivery address");
 $("postcodeTitle").textContent=address.postcode?"Postcode added":"Add postcode";
 $("postcodeSummary").textContent=address.postcode||"Required to check delivery coverage";
 $("notesSummary").textContent=notes||"Add instructions for the kitchen";
 $("checkoutTotal").textContent=money(subtotal());
 $("scheduleOption").classList.toggle("active",scheduled);$("asapOption").classList.toggle("active",!scheduled);
 updateScheduleText();
}
function openSummary(){
 $("summaryItems").innerHTML=cart.map(row=>{const item=menuItems.find(d=>d.id===row.id);return item?`<div class="summary-item"><span>${row.qty} × ${escapeHtml(item.name)}</span><b>${money(item.price*row.qty)}</b></div>`:''}).join("");
 $("summarySubtotal").textContent=money(subtotal());$("summaryTotal").textContent=money(subtotal());openModal("summaryModal");
}
function finishDemo(){
 if(!cart.length){setView("menuView");showToast("Your basket is empty");return}
 if(!address.first||!address.phone||!address.email||(service==="Delivery"&&(!address.postcode||!address.street||!address.city))){openAddress();showToast("Please add the required customer details");return}
 const payment=document.querySelector('input[name="payment"]:checked')?.value||"Card";
 $("confirmationSummary").innerHTML=`<div class="summary-row"><span>Order type</span><b>${service}</b></div><div class="summary-row"><span>Customer</span><b>${escapeHtml(address.first+" "+address.last)}</b></div><div class="summary-row"><span>Schedule</span><b>${scheduled?escapeHtml(scheduleDay+" · "+scheduleSlot):"ASAP (sample)"}</b></div><div class="summary-row"><span>Payment choice</span><b>${escapeHtml(payment)} (demo)</b></div><div class="summary-row total"><span>Basket subtotal</span><b>${money(subtotal())}</b></div>`;
 setView("confirmationView");
}
document.querySelectorAll("[data-category]").forEach(button=>button.addEventListener("click",()=>{category=button.dataset.category;document.querySelectorAll(".category-tab").forEach(tab=>tab.classList.toggle("active",tab===button));renderMenu()}));
document.querySelectorAll("[data-service]").forEach(button=>button.addEventListener("click",()=>{setService(button.dataset.service);if($("checkoutView").classList.contains("active"))renderCheckout();if($("basketView").classList.contains("active"))renderBasket()}));
document.querySelectorAll("[data-go]").forEach(button=>button.addEventListener("click",()=>setView(button.dataset.go)));
$("menuResults").addEventListener("click",event=>{
 const add=event.target.closest("[data-add]");if(add){addItem(add.dataset.add);return}
 const collapse=event.target.closest("[data-collapse]");if(collapse){const content=document.querySelector('[data-group-content="'+CSS.escape(collapse.dataset.collapse)+'"]');if(content){const isHidden=content.hidden;content.hidden=!isHidden;collapse.lastElementChild.textContent=isHidden?"⌃":"⌄"}}
});
$("dishSearch").addEventListener("input",event=>{search=event.target.value.toLowerCase().trim();renderMenu()});
$("headerCart").addEventListener("click",()=>setView("basketView"));
$("viewBasket").addEventListener("click",()=>setView("basketView"));
$("basketItems").addEventListener("click",event=>{
 const remove=event.target.closest("[data-remove]");if(remove){cart=cart.filter(row=>row.id!==remove.dataset.remove);saveCart();return}
 const qty=event.target.closest("[data-qty]");if(qty)changeQty(qty.dataset.id,Number(qty.dataset.qty));
});
$("toCheckout").addEventListener("click",()=>{if(!cart.length){showToast("Add a dish before checkout");return}setView("checkoutView")});
$("add-more")?.addEventListener?.("click",()=>setView("menuView"));
$("openSchedule").addEventListener("click",()=>openModal("scheduleModal"));
$("scheduleOption").addEventListener("click",()=>openModal("scheduleModal"));
$("asapOption").addEventListener("click",()=>{scheduled=false;renderCheckout()});
document.querySelectorAll("[data-day]").forEach(button=>button.addEventListener("click",()=>{scheduleDay=button.dataset.day;document.querySelectorAll("[data-day]").forEach(b=>b.classList.toggle("active",b===button));}));
$("confirmSchedule").addEventListener("click",()=>{scheduleSlot=document.querySelector('input[name="slot"]:checked')?.value||"12:00 PM – 12:15 PM";scheduled=true;closeModal("scheduleModal");renderCheckout();showToast("Sample schedule selected")});
$("editAddress").addEventListener("click",openAddress);$("editPostcode").addEventListener("click",openAddress);
$("addressForm").addEventListener("submit",event=>{
 event.preventDefault();
 address={first:$("firstName").value.trim(),last:$("lastName").value.trim(),email:$("email").value.trim(),phone:$("phone").value.trim(),postcode:$("postcode").value.trim(),building:$("building").value.trim(),street:$("street").value.trim(),city:$("city").value.trim()};
 address.full=[address.building,address.street,address.city,address.postcode].filter(Boolean).join(", ");
 closeModal("addressModal");renderCheckout();showToast("Customer details saved in this browser");
});
$("editNotes").addEventListener("click",()=>{ $("orderNotes").value=notes;openModal("notesModal")});
$("saveNotes").addEventListener("click",()=>{notes=$("orderNotes").value.trim();closeModal("notesModal");renderCheckout()});
$("showSummary").addEventListener("click",openSummary);
$("toggleVoucher").addEventListener("click",()=>{$("voucherInput").hidden=!$("voucherInput").hidden;$("toggleVoucher").textContent=$("voucherInput").hidden?"＋":"−"});
$("applyVoucher").addEventListener("click",()=>{$("voucherMessage").textContent="Voucher service is not connected in this demo. No discount was applied."});
$("placeDemoOrder").addEventListener("click",finishDemo);
document.querySelectorAll("[data-close]").forEach(button=>button.addEventListener("click",()=>closeModal(button.dataset.close)));
document.querySelectorAll(".modal-screen").forEach(modal=>modal.addEventListener("click",event=>{if(event.target===modal)closeModal(modal.id)}));
document.addEventListener("keydown",event=>{if(event.key==="Escape")document.querySelectorAll(".modal-screen.open").forEach(modal=>closeModal(modal.id))});
setService(service);renderMenu();renderBasket();
if(location.hash){const target=location.hash.slice(1);const lookup={starters:"Starters",biryanis:"Biryanis",tiffins:"Tiffins"};if(lookup[target]){category=lookup[target];document.querySelectorAll(".category-tab").forEach(tab=>tab.classList.toggle("active",tab.dataset.category===category));renderMenu()}}
updateCartBadges();