const CART_KEY = "andhraDeluxeReferenceCart";
const money = value => "£" + Number(value).toFixed(2);
const foodImages = {
  biryani:"https://images.pexels.com/photos/16020573/pexels-photo-16020573.jpeg?auto=compress&cs=tinysrgb&w=650",
  curry:"https://images.pexels.com/photos/35532821/pexels-photo-35532821.jpeg?auto=compress&cs=tinysrgb&w=650",
  dosa:"https://images.pexels.com/photos/35351659/pexels-photo-35351659.jpeg?auto=compress&cs=tinysrgb&w=650"
};
const menuItems = [
  {id:"mokkajona-vada",name:"Mokkajona Vada",category:"Veg Starters",price:6.99,description:"Crisp corn vada with a savoury South Indian seasoning.",veg:true,image:"dosa"},
  {id:"puttagodugulu-miriyalu-vepudu",name:"Puttagodugulu Miriyalu Vepudu",category:"Veg Starters",price:7.99,description:"Mushrooms tossed with pepper, garlic and spices.",veg:true,image:"curry"},
  {id:"pandumirchi-paneer-pakoda",name:"Pandumirchi Paneer Pakoda",category:"Veg Starters",price:8.49,description:"Paneer coated in a spiced gram-flour batter.",veg:true,image:"dosa"},
  {id:"kadak-gobi-65",name:"Kadak Gobi 65",category:"Veg Starters",price:8.49,description:"Crispy cauliflower with Indian spices.",veg:true,image:"curry"},
  {id:"chatpat-chilly-mushroom",name:"Chatpat Chilly Mushroom",category:"Veg Starters",price:7.99,description:"Mushrooms tossed in a chilli sauce.",veg:true,image:"curry"},
  {id:"salt-pepper-kaju-broccoli",name:"Salt and Pepper Kaju Broccoli",category:"Veg Starters",price:8.49,description:"Broccoli and cashews with pepper seasoning.",veg:true,image:"curry"},
  {id:"patnam-paneer-sticks",name:"Patnam Paneer Sticks",category:"Veg Starters",price:8.49,description:"Paneer cooked with red chilli and spices.",veg:true,image:"dosa"},
  {id:"gongura-paneer-vepudu",name:"Gongura Paneer Vepudu",category:"Veg Starters",price:9.49,description:"Paneer tossed with tangy gongura.",veg:true,image:"curry",tag:"Must try"},
  {id:"aloo-bonda-blast",name:"Aloo Bonda Blast",category:"Veg Starters",price:7.49,description:"Spiced potato balls in a crisp gram-flour coating.",veg:true,image:"dosa"},
  {id:"south-singaria-lollipop",name:"South Singaria Lollipop",category:"Non-Veg Starters",price:7.99,description:"A popular chicken starter.",veg:false,image:"curry",tag:"Popular"},
  {id:"kothimeera-kodi-vepudu",name:"Kothimeera Kodi Vepudu",category:"Non-Veg Starters",price:8.49,description:"Chicken cooked with coriander and spices.",veg:false,image:"curry"},
  {id:"ulli-karam-vankaya",name:"Ulli Karam Vankaya",category:"Veg Curries",price:9.49,description:"Aubergine cooked with onion and spice.",veg:true,image:"curry",tag:"Must try"},
  {id:"nizami-handi",name:"Nizami Handi",category:"Veg Curries",price:8.99,description:"A hearty vegetable curry.",veg:true,image:"curry"},
  {id:"andhra-chicken-curry",name:"Andhra Chicken Curry (Bone)",category:"Non-Veg Curries",price:8.49,description:"Chicken cooked with Andhra-style spices.",veg:false,image:"curry"},
  {id:"chettinadu-chicken-curry",name:"Chettinadu Chicken Curry",category:"Non-Veg Curries",price:9.99,description:"Chicken curry with a bold South Indian spice blend.",veg:false,image:"curry",tag:"Must try"},
  {id:"miryala-mamsam-kura",name:"Miryala Mamsam Kura",category:"Non-Veg Curries",price:9.99,description:"Lamb curry with pepper and spices.",veg:false,image:"curry"},
  {id:"guthi-vankayi-pulao",name:"Guthi Vankayi Pulao",category:"Veg Biryanis & Pulao",price:9.49,description:"Aromatic rice cooked with spiced aubergine.",veg:true,image:"biryani"},
  {id:"pachimirchi-paneer-biryani",name:"Pachimirchi Paneer Biryani",category:"Veg Biryanis & Pulao",price:9.99,description:"Paneer and green chilli flavours with biryani rice.",veg:true,image:"biryani"},
  {id:"gongura-mushroom-biryani",name:"Gongura Mushroom Biryani",category:"Veg Biryanis & Pulao",price:10.29,description:"Mushrooms and tangy gongura with fragrant rice.",veg:true,image:"biryani"},
  {id:"hyderabadi-chicken-dum-biryani",name:"Hyderabadi Chicken Dum Biryani",category:"Non-Veg Biryanis & Pulao",price:9.99,description:"Chicken dum biryani with aromatic spices.",veg:false,image:"biryani",tag:"Popular"},
  {id:"andhra-chicken-fry-biryani",name:"Andhra Chicken Fry Piece Biryani",category:"Non-Veg Biryanis & Pulao",price:10.49,description:"Fragrant rice with Andhra-style fried chicken.",veg:false,image:"biryani",tag:"Popular"},
  {id:"gongur-mutton-biryani",name:"Gongur Mutton Biryani",category:"Non-Veg Biryanis & Pulao",price:12.99,description:"Mutton biryani with tangy gongura.",veg:false,image:"biryani",tag:"Must try"},
  {id:"raju-gari-kodi-pulao",name:"Raju Gari Kodi Pulao",category:"Non-Veg Biryanis & Pulao",price:12.99,description:"Chicken pulao with rich spices.",veg:false,image:"biryani",tag:"Must try"},
  {id:"plain-naan",name:"Plain Naan",category:"Breads & Sides",price:3.00,description:"Soft Indian bread.",veg:true,image:"dosa"},
  {id:"butter-naan",name:"Butter Naan",category:"Breads & Sides",price:3.49,description:"Soft naan finished with butter.",veg:true,image:"dosa"},
  {id:"garlic-naan",name:"Garlic Naan",category:"Breads & Sides",price:3.79,description:"Naan topped with garlic.",veg:true,image:"dosa"},
  {id:"tandoori-roti",name:"Tandoori Roti",category:"Breads & Sides",price:2.99,description:"Traditional tandoori bread.",veg:true,image:"dosa"},
  {id:"dry-fruit-lassi",name:"Dry Fruit Lassi 250ml",category:"Drinks",price:5.99,description:"Yoghurt drink with dry fruits.",veg:true,image:"dosa"},
  {id:"rajahmundry-rose-milk",name:"Rajahmundry Rose Milk 250ml",category:"Drinks",price:5.99,description:"Rose milk inspired by Rajahmundry.",veg:true,image:"dosa"},
  {id:"thums-up",name:"Thums Up",category:"Drinks",price:2.49,description:"Chilled soft drink.",veg:true,image:"dosa"},
  {id:"any-can-drink",name:"Any Can Drink",category:"Drinks",price:1.89,description:"Choose from available canned drinks.",veg:true,image:"dosa"}
];
const categories = ["All","Veg Starters","Non-Veg Starters","Veg Curries","Non-Veg Curries","Veg Biryanis & Pulao","Non-Veg Biryanis & Pulao","Breads & Sides","Drinks"];
const $ = id => document.getElementById(id);
let selectedCategory = "All";
let selectedFulfilment = "Pickup";
let selectedItem = null;
let selectedQty = 1;
let cart = [];
let scheduledText = "As soon as possible · Subject to restaurant confirmation";
let searchText = "";
const escapeHtml = value => String(value ?? "").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
try {
  const saved = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
  if (Array.isArray(saved)) cart = saved.filter(row => row && menuItems.some(item => item.id === row.id) && Number.isInteger(row.qty) && row.qty > 0);
} catch { cart = []; }

function subtotal(){ return cart.reduce((sum,row)=>sum+row.price*row.qty,0); }
function count(){ return cart.reduce((sum,row)=>sum+row.qty,0); }
function saveCart(){ localStorage.setItem(CART_KEY,JSON.stringify(cart)); renderCart(); }
function imageFor(item){ return foodImages[item.image] || foodImages.curry; }

function renderCategories(){
  $("categoryBar").innerHTML = categories.map(category =>
    '<button type="button" class="category-pill '+(selectedCategory===category?'active':'')+'" data-category="'+category.replace(/"/g,'&quot;')+'">'+category+'</button>'
  ).join("");
}
function renderMenu(){
  const groups = selectedCategory === "All" ? categories.slice(1) : [selectedCategory];
  $("menuList").innerHTML = groups.map(category => {
    const items = menuItems.filter(item=>item.category===category && (!searchText || (item.name+" "+item.description+" "+item.category).toLowerCase().includes(searchText)));
    if(!items.length) return "";
    return '<section class="menu-group" id="group-'+category.toLowerCase().replace(/[^a-z0-9]+/g,'-')+'"><div class="menu-group-heading"><span>'+category+'</span><span>'+items.length+' items</span></div><div class="menu-items">'+items.map(item=>{
      return '<article class="menu-product"><div class="menu-product-copy"><span class="veg-mark '+(item.veg?'':'nonveg')+'"><i></i>'+(item.veg?'VEGETARIAN':'NON-VEGETARIAN')+'</span><h3>'+item.name+'</h3><p>'+item.description+'</p><span class="product-price">'+money(item.price)+'</span>'+(item.tag?'<small class="item-tag">'+item.tag+'</small>':'')+'</div><div class="product-photo"><img src="'+imageFor(item)+'" alt="'+item.name+'" loading="lazy"><button type="button" data-add="'+item.id+'" aria-label="Add '+item.name+'">+</button></div></article>';
    }).join("")+'</div></section>';
  }).join("");
  if (!$("menuList").innerHTML) $("menuList").innerHTML = '<p class="no-search-results">No dishes match your search. Try another dish or category.</p>';
}
function updateFacts(){
  $("basketBar").hidden = count()===0;
  $("basketCount").textContent = count()+" item"+(count()===1?"":"s")+" in basket";
  $("basketSubtotal").textContent = money(subtotal());
  const menuCartCount = $("menuCartCount");
  if (menuCartCount) menuCartCount.textContent = String(count());
  $("basketDrawerTotal").textContent = money(subtotal());
  $("basketItems").innerHTML = cart.length ? cart.map((row,index)=>
    '<article class="basket-row"><div><h3>'+escapeHtml(row.name)+'</h3><small>'+money(row.price)+' each · '+escapeHtml(row.spice||"Regular")+(row.note?" · "+escapeHtml(row.note):"")+'</small><strong>'+money(row.price*row.qty)+'</strong></div><div class="basket-quantity"><button type="button" data-change="'+index+'" data-delta="-1">−</button><b>'+row.qty+'</b><button type="button" data-change="'+index+'" data-delta="1">+</button></div></article>'
  ).join("") : '<div class="basket-empty">Your basket is empty.<br>Choose a dish to get started.</div>';
}
function openBasket(){
  $("basketDrawer").classList.add("open");$("basketShade").classList.add("open");$("basketDrawer").setAttribute("aria-hidden","false");
}
function closeBasket(){
  $("basketDrawer").classList.remove("open");$("basketShade").classList.remove("open");$("basketDrawer").setAttribute("aria-hidden","true");
}
function openItem(itemId){
  selectedItem=menuItems.find(item=>item.id===itemId); if(!selectedItem)return;
  selectedQty=1;$("itemTitle").textContent=selectedItem.name;$("itemDescription").textContent=selectedItem.description;
  $("itemImage").src=imageFor(selectedItem);$("itemImage").alt=selectedItem.name;
  $("itemQuantity").textContent="1";$("itemPrice").textContent=money(selectedItem.price);
  $("itemNote").value="";$("itemSpice").value="Regular";$("itemModalShade").classList.add("open");
}
function closeItem(){ $("itemModalShade").classList.remove("open"); }
function changeItemQty(delta){
  selectedQty=Math.max(1,Math.min(20,selectedQty+delta));$("itemQuantity").textContent=String(selectedQty);
  $("itemPrice").textContent=money(selectedItem.price*selectedQty);
}
function addSelected(){
  if(!selectedItem)return;
  cart.push({id:selectedItem.id,name:selectedItem.name,price:selectedItem.price,qty:selectedQty,spice:$("itemSpice").value,note:$("itemNote").value.trim()});
  saveCart();closeItem();openBasket();
}
function setFulfilment(type){
  selectedFulfilment=type;
  document.querySelectorAll("[data-fulfilment]").forEach(button=>button.classList.toggle("active",button.dataset.fulfilment===type));
  $("fulfilmentNotice").textContent=type==="Pickup"
    ?"Pickup requests can be prepared in this demo. Final availability is confirmed by the restaurant."
    :"Delivery is a request only in this demo. Coverage, fees and availability must be confirmed by the restaurant.";
  renderCheckoutFulfilment();
}
function renderCheckoutFulfilment(){
  $("checkoutFulfilment").innerHTML=["Pickup","Delivery"].map(type=>'<button type="button" data-checkout-type="'+type+'" class="'+(selectedFulfilment===type?"active":"")+'">'+(type==="Pickup"?"↗ ":"⌖ ")+type+'</button>').join("");
  $("addressField").hidden=selectedFulfilment!=="Delivery";
  $("postcodeField").hidden=selectedFulfilment!=="Delivery";
}
function showSchedule(){ $("scheduleModalShade").classList.add("open"); }
function hideSchedule(){ $("scheduleModalShade").classList.remove("open"); }
function saveSchedule(){
  const date=$("scheduleDate").value;const time=$("scheduleTime").value;
  if(!date||!time){alert("Choose both a date and preferred time.");return;}
  scheduledText=new Date(date+"T"+time).toLocaleString(undefined,{weekday:"short",day:"numeric",month:"short"})+" · "+time+" (requested)";
  $("scheduleSummary").textContent=scheduledText;
  $("openSchedule").querySelector("small").textContent=time;
  hideSchedule();
}
function renderCheckoutTotals(){
  $("checkoutTotal").textContent=money(subtotal());$("proceedTotal").textContent=money(subtotal());
  $("billBreakdown").innerHTML='<div><span>Items subtotal</span><b>'+money(subtotal())+'</b></div><div><span>Delivery fee</span><span>To be confirmed</span></div>';
}
function showCheckout(){
  if(!cart.length){alert("Your basket is empty.");return;}
  closeBasket();$("storeView").hidden=true;$("basketBar").hidden=true;$("checkoutView").hidden=false;
  renderCheckoutFulfilment();renderCheckoutTotals();$("scheduleSummary").textContent=scheduledText;
  $("selectedPayment").textContent=document.querySelector('input[name="payment"]:checked').value;
  window.scrollTo({top:0,behavior:"instant"});location.hash="checkout";
}
function backToStore(){
  $("checkoutView").hidden=true;$("storeView").hidden=false;updateFacts();window.scrollTo({top:0,behavior:"instant"});history.replaceState(null,"",location.pathname);
}

$("searchToggle").addEventListener("click",()=>{
  const row=$("menuSearchRow");
  row.hidden=!row.hidden;
  if(!row.hidden)$("menuSearch").focus();
});
$("menuSearch").addEventListener("input",event=>{
  searchText=event.target.value.toLowerCase().trim();
  renderMenu();
});
$("categoryBar").addEventListener("click",event=>{
  const button=event.target.closest("[data-category]");if(!button)return;
  selectedCategory=button.dataset.category;renderCategories();renderMenu();
});
$("menuList").addEventListener("click",event=>{
  const button=event.target.closest("[data-add]");if(button)openItem(button.dataset.add);
});
$("basketItems").addEventListener("click",event=>{
  const button=event.target.closest("[data-change]");if(!button)return;
  const index=Number(button.dataset.change);const delta=Number(button.dataset.delta);const row=cart[index];if(!row)return;
  row.qty+=delta;if(row.qty<=0)cart.splice(index,1);saveCart();
});
document.querySelectorAll("[data-fulfilment]").forEach(button=>button.addEventListener("click",()=>setFulfilment(button.dataset.fulfilment)));
$("checkoutFulfilment").addEventListener("click",event=>{
  const button=event.target.closest("[data-checkout-type]");if(button)setFulfilment(button.dataset.checkoutType);
});
$("searchToggle").addEventListener("click",()=>{const row=$("menuSearchRow");row.hidden=!row.hidden;if(!row.hidden)$("menuSearch").focus();});
$("menuSearch").addEventListener("input",event=>{searchText=event.target.value.toLowerCase().trim();renderMenu();});
$("storeInfoButton").addEventListener("click",()=>alert("Restaurant rating, minimum order and delivery distance will be added after the restaurant confirms these details."));
$("openSchedule").addEventListener("click",showSchedule);
$("closeSchedule").addEventListener("click",hideSchedule);
$("saveSchedule").addEventListener("click",saveSchedule);
$("scheduleModalShade").addEventListener("click",event=>{if(event.target===$("scheduleModalShade"))hideSchedule();});
$("openBasket").addEventListener("click",openBasket);
$("closeBasket").addEventListener("click",closeBasket);
$("basketShade").addEventListener("click",closeBasket);
$("checkoutButton").addEventListener("click",showCheckout);
$("backToStore").addEventListener("click",backToStore);
$("closeItemModal").addEventListener("click",closeItem);
$("itemModalShade").addEventListener("click",event=>{if(event.target===$("itemModalShade"))closeItem();});
$("itemMinus").addEventListener("click",()=>changeItemQty(-1));
$("itemPlus").addEventListener("click",()=>changeItemQty(1));
$("addItemButton").addEventListener("click",addSelected);
$("voucherToggle").addEventListener("click",()=>{$("voucherEntry").hidden=!$("voucherEntry").hidden;});
$("applyVoucher").addEventListener("click",()=>alert("Voucher codes are not connected in this demo. No discount has been applied."));
$("savedCardsButton").addEventListener("click",()=>$("savedCardModalShade").classList.add("open"));
$("closeSavedCards").addEventListener("click",()=>$("savedCardModalShade").classList.remove("open"));
$("savedCardModalShade").addEventListener("click",event=>{if(event.target===$("savedCardModalShade"))$("savedCardModalShade").classList.remove("open");});
$("addSavedCard").addEventListener("click",()=>alert("Adding and storing cards requires a secure payment provider. Do not enter card details in this demo."));
$("checkoutMenuButton").addEventListener("click",()=>{$("checkoutMenuPanel").hidden=!$("checkoutMenuPanel").hidden;});
$("returnToMenu").addEventListener("click",()=>{ $("checkoutMenuPanel").hidden=true; backToStore(); });
$("returnToBasket").addEventListener("click",()=>{ $("checkoutMenuPanel").hidden=true; backToStore(); openBasket(); });
document.querySelectorAll('input[name="payment"]').forEach(input=>input.addEventListener("change",()=>{$("selectedPayment").textContent=input.value;}));
$("proceedButton").addEventListener("click",()=>{
  const name=$("customerName").value.trim();const phone=$("customerPhone").value.trim();
  if(!name||!phone){alert("Please enter your name and phone number.");return;}
  if(selectedFulfilment==="Delivery"&&(!$("customerAddress").value.trim()||!$("customerPostcode").value.trim())){alert("Please enter your delivery address and postcode.");return;}
  alert("This is a demo checkout. No order has been submitted and no payment has been taken. Your basket has been kept.");
});
document.addEventListener("keydown",event=>{if(event.key==="Escape"){closeBasket();closeItem();hideSchedule();$("savedCardModalShade").classList.remove("open");}});
function renderCart(){updateFacts();}
renderCategories();renderMenu();updateFacts();renderCheckoutFulfilment();renderCart();
