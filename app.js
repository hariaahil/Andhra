const RESTAURANT_PHONE = "441159190422";
const CART_KEY = "andhraDeluxeCartV1";
const money = value => "£" + Number(value).toFixed(2);
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[char]));

const menuItems = [
  {id:"mokkajona-vada",name:"Mokkajona Vada",category:"Veg Starters",price:6.99,description:"Crispy outside and soft inside, with a spicy and sweet flavour.",veg:true,icon:"🟡"},
  {id:"puttagodugulu-miriyalu-vepudu",name:"Puttagodugulu Miriyalu Vepudu",category:"Veg Starters",price:7.99,description:"Mushrooms tossed with pepper, garlic and South Indian spices.",veg:true,icon:"🍄"},
  {id:"pandumirchi-paneer-pakoda",name:"Pandumirchi Paneer Pakoda",category:"Veg Starters",price:8.49,description:"Paneer coated with spices and gram flour, then fried until crisp.",veg:true,icon:"🧀"},
  {id:"kadak-gobi-65",name:"Kadak Gobi 65",category:"Veg Starters",price:8.49,description:"A crispy cauliflower snack with Indian spices.",veg:true,icon:"🥦"},
  {id:"chatpat-chilly-mushroom",name:"Chatpat Chilly Mushroom",category:"Veg Starters",price:7.99,description:"Crispy mushrooms in a tasty chilli sauce.",veg:true,icon:"🍄"},
  {id:"salt-pepper-kaju-broccoli",name:"Salt and Pepper Kaju Broccoli",category:"Veg Starters",price:8.49,description:"Broccoli and cashews tossed with spices.",veg:true,icon:"🥦"},
  {id:"patnam-paneer-sticks",name:"Patnam Panner Sticks",category:"Veg Starters",price:8.49,description:"Paneer cooked with red chilli and spices.",veg:true,icon:"🧀"},
  {id:"crispy-peri-peri-gobi",name:"Crispy Peri Peri Gobi",category:"Veg Starters",price:8.49,description:"Crispy cauliflower with a peri peri flavour.",veg:true,icon:"🥦"},
  {id:"hyderabadi-cheese-fried-broccoli",name:"Hyderabadi Cheese Fried Broccoli",category:"Veg Starters",price:8.99,description:"Broccoli with cheese and Hyderabadi-style spices.",veg:true,icon:"🥦"},
  {id:"gongura-paneer-vepudu",name:"Gongura Paneer Vepudu",category:"Veg Starters",price:9.49,description:"Fried paneer tossed with tangy gongura.",veg:true,icon:"🌿",tag:"Must try"},
  {id:"aloo-bonda-blast",name:"Aloo Bonda Blast",category:"Veg Starters",price:7.49,description:"Spiced potato balls in a crisp gram-flour coating.",veg:true,icon:"🥔"},
  {id:"papodam",name:"Papodam",category:"Veg Starters",price:2.79,description:"A crisp side for your meal.",veg:true,icon:"🫓"},
  {id:"french-fries",name:"French Fries",category:"Veg Starters",price:3.29,description:"Crispy fries.",veg:true,icon:"🍟"},
  {id:"paneer-tikka",name:"Paneer Tikka",category:"Tandoori Starters",price:7.99,description:"Paneer tikka with Indian spices.",veg:true,icon:"🧀"},
  {id:"mushroom-tikka",name:"Mushroom Tikka",category:"Tandoori Starters",price:7.99,description:"Mushrooms cooked in tandoori-style spices.",veg:true,icon:"🍄"},
  {id:"south-singaria-lollipop",name:"South Singaria Lollipop",category:"Non-Veg Starters",price:7.99,description:"A popular chicken starter.",veg:false,icon:"🍗",tag:"Popular"},
  {id:"kothimeera-kodi-vepudu",name:"Kothimeera Kodi Vepudu",category:"Non-Veg Starters",price:8.49,description:"Chicken cooked with coriander and spices.",veg:false,icon:"🍗"},
  {id:"ulli-karam-vankaya",name:"Ulli Karam Vankaya",category:"Veg Curries",price:9.49,description:"Aubergine cooked with onion and spice.",veg:true,icon:"🍆",tag:"Must try"},
  {id:"nizami-handi",name:"Nizami Handi",category:"Veg Curries",price:8.99,description:"A hearty vegetable curry.",veg:true,icon:"🥘"},
  {id:"andhra-chicken-curry",name:"Andhra Chicken Curry (Bone)",category:"Non-Veg Curries",price:8.49,description:"Chicken cooked with Andhra-style spices.",veg:false,icon:"🍗"},
  {id:"chettinadu-chicken-curry",name:"Chettinadu Chicken Curry",category:"Non-Veg Curries",price:9.99,description:"Chicken curry with a bold South Indian spice blend.",veg:false,icon:"🍗",tag:"Must try"},
  {id:"miryala-mamsam-kura",name:"Miryala Mamsam Kura",category:"Non-Veg Curries",price:9.99,description:"Lamb curry with pepper and spices.",veg:false,icon:"🍖"},
  {id:"guthi-vankayi-pulao",name:"Guthi Vankayi Pulao",category:"Veg Biryanis & Pulao",price:9.49,description:"Aromatic rice cooked with spiced aubergine.",veg:true,icon:"🍆"},
  {id:"pachimirchi-paneer-biryani",name:"Pachimirchi Paneer Biryani",category:"Veg Biryanis & Pulao",price:9.99,description:"Paneer and green chilli flavours with biryani rice.",veg:true,icon:"🧀"},
  {id:"gongura-mushroom-biryani",name:"Gongura Mushroom Biryani",category:"Veg Biryanis & Pulao",price:10.29,description:"Mushrooms and tangy gongura with fragrant rice.",veg:true,icon:"🌿"},
  {id:"hyderabadi-chicken-dum-biryani",name:"Hyderabadi Chicken Dum Biryani",category:"Non-Veg Biryanis & Pulao",price:9.99,description:"Chicken dum biryani with aromatic spices.",veg:false,icon:"🍛",tag:"Popular"},
  {id:"andhra-chicken-fry-biryani",name:"Andhra Chicken Fry Piece Biryani",category:"Non-Veg Biryanis & Pulao",price:10.49,description:"Fragrant biryani rice served with Andhra-style fried chicken.",veg:false,icon:"🍛",tag:"Popular"},
  {id:"gongur-mutton-biryani",name:"Gongur Mutton Biryani",category:"Non-Veg Biryanis & Pulao",price:12.99,description:"Mutton biryani with tangy gongura.",veg:false,icon:"🍖",tag:"Must try"},
  {id:"raju-gari-kodi-pulao",name:"Raju Gari Kodi Pulao",category:"Non-Veg Biryanis & Pulao",price:12.99,description:"A chicken pulao with rich spices.",veg:false,icon:"🍗",tag:"Must try"},
  {id:"plain-naan",name:"Plain Naan",category:"Breads & Sides",price:3.00,description:"Soft Indian bread.",veg:true,icon:"🫓"},
  {id:"butter-naan",name:"Butter Naan",category:"Breads & Sides",price:3.49,description:"Soft naan with butter.",veg:true,icon:"🫓"},
  {id:"garlic-naan",name:"Garlic Naan",category:"Breads & Sides",price:3.79,description:"Naan topped with garlic.",veg:true,icon:"🫓"},
  {id:"coriander-naan",name:"Coriander Naan",category:"Breads & Sides",price:3.79,description:"Naan topped with coriander.",veg:true,icon:"🫓"},
  {id:"garlic-coriander-naan",name:"Garlic Coriander Naan",category:"Breads & Sides",price:4.19,description:"Naan with garlic and coriander.",veg:true,icon:"🫓"},
  {id:"tandoori-roti",name:"Tandoori Roti",category:"Breads & Sides",price:2.99,description:"Traditional tandoori bread.",veg:true,icon:"🫓"},
  {id:"tandoori-roti-butter",name:"Tandoori Roti with Butter",category:"Breads & Sides",price:2.99,description:"Tandoori roti with butter.",veg:true,icon:"🫓"},
  {id:"dry-fruit-lassi",name:"Dry Fruit Lassi 250ml",category:"Drinks",price:5.99,description:"Yoghurt drink with sugar and dry fruits.",veg:true,icon:"🥤"},
  {id:"rajahmundry-rose-milk",name:"Rajahmundry Rose Milk 250ml",category:"Drinks",price:5.99,description:"Rose milk inspired by Rajahmundry.",veg:true,icon:"🥛"},
  {id:"thums-up",name:"Thums Up",category:"Drinks",price:2.49,description:"Chilled soft drink.",veg:true,icon:"🥤"},
  {id:"any-can-drink",name:"Any Can Drink",category:"Drinks",price:1.89,description:"Choose from available canned drinks.",veg:true,icon:"🥤"}
];

const categoryOrder = ["All","Veg Starters","Tandoori Starters","Non-Veg Starters","Veg Curries","Non-Veg Curries","Veg Biryanis & Pulao","Non-Veg Biryanis & Pulao","Breads & Sides","Drinks"];
const featuredIds = ["andhra-chicken-fry-biryani","gongur-mutton-biryani","raju-gari-kodi-pulao"];
let activeCategory = "All";
let searchText = "";
let vegOnly = false;
let selectedItem = null;
let modalQuantity = 1;
let selectedSpice = "Medium";
let orderType = "Collection";
let cart = [];

try {
  const saved = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
  if (Array.isArray(saved)) cart = saved.filter(item => item && menuItems.some(dish => dish.id === item.id) && Number.isInteger(item.qty) && item.qty > 0);
} catch (error) {
  cart = [];
}

const byId = id => document.getElementById(id);
const getSubtotal = () => cart.reduce((sum, item) => sum + item.price * item.qty, 0);
const getCount = () => cart.reduce((sum, item) => sum + item.qty, 0);

function openModal(id) {
  const modal = byId(id);
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("lock");
}
function closeModal(id) {
  const modal = byId(id);
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  if (!document.querySelector(".modal-backdrop.open")) document.body.classList.remove("lock");
}

function renderFeatured() {
  const featured = menuItems.filter(item => featuredIds.includes(item.id));
  byId("featuredItems").innerHTML = featured.map((item, index) => `
    <article class="featured-card">
      <div class="featured-food" aria-hidden="true">${item.icon}</div>
      <small>${index === 0 ? "CUSTOMER FAVOURITE" : index === 1 ? "ANDHRA SPECIAL" : "CHEF'S PICK"}</small>
      <h3>${escapeHtml(item.name)}</h3>
      <p>${escapeHtml(item.description)}</p>
      <div class="featured-footer"><span>${money(item.price)}</span><button type="button" data-add-item="${item.id}">Add to basket +</button></div>
    </article>`).join("");
}

function renderCategories() {
  const list = byId("categoryList");
  list.innerHTML = categoryOrder.map(category => {
    const count = category === "All" ? menuItems.length : menuItems.filter(item => item.category === category).length;
    return `<button type="button" class="category-btn ${activeCategory === category ? "active" : ""}" data-category="${escapeHtml(category)}">${escapeHtml(category)}<span>${count}</span></button>`;
  }).join("");
}

function getFilteredItems() {
  return menuItems.filter(item => {
    const categoryMatch = activeCategory === "All" || item.category === activeCategory;
    const vegMatch = !vegOnly || item.veg;
    const searchMatch = !searchText || (item.name + " " + item.description + " " + item.category).toLowerCase().includes(searchText);
    return categoryMatch && vegMatch && searchMatch;
  });
}

function renderMenu() {
  const items = getFilteredItems();
  const results = byId("menuResults");
  if (!items.length) {
    results.innerHTML = '<div class="empty-results">No dishes found. Try another search or category.</div>';
    return;
  }
  const groups = {};
  items.forEach(item => {
    if (!groups[item.category]) groups[item.category] = [];
    groups[item.category].push(item);
  });
  results.innerHTML = Object.entries(groups).map(([category, dishes]) => `
    <section class="menu-group">
      <h3>${escapeHtml(category)}</h3>
      <div class="menu-grid">
        ${dishes.map(item => `
          <article class="menu-card">
            <div>
              <h4>${escapeHtml(item.name)}</h4>
              <p>${escapeHtml(item.description)}</p>
              <span class="dish-price">${money(item.price)}</span>
              ${item.tag ? `<span class="dish-tag">${escapeHtml(item.tag)}</span>` : ""}
            </div>
            <div class="menu-card-side"><span class="food-icon" aria-hidden="true">${item.icon}</span><button type="button" class="add-dish" data-add-item="${item.id}" aria-label="Add ${escapeHtml(item.name)}">+</button></div>
          </article>`).join("")}
      </div>
    </section>`).join("");
}

function setCategory(category) {
  activeCategory = category;
  renderCategories();
  renderMenu();
}

function showItem(itemId) {
  selectedItem = menuItems.find(item => item.id === itemId);
  if (!selectedItem) return;
  modalQuantity = 1;
  selectedSpice = "Medium";
  byId("modalTitle").textContent = selectedItem.name;
  byId("modalDescription").textContent = selectedItem.description;
  byId("modalQuantity").textContent = String(modalQuantity);
  byId("modalPrice").textContent = money(selectedItem.price);
  byId("itemNote").value = "";
  document.querySelectorAll("[data-spice]").forEach(button => button.classList.toggle("active", button.dataset.spice === selectedSpice));
  openModal("itemModal");
}

function updateModalQuantity(change) {
  if (!selectedItem) return;
  modalQuantity = Math.max(1, Math.min(20, modalQuantity + change));
  byId("modalQuantity").textContent = String(modalQuantity);
  byId("modalPrice").textContent = money(selectedItem.price * modalQuantity);
}

function addSelectedItem() {
  if (!selectedItem) return;
  const note = byId("itemNote").value.trim();
  cart.push({
    key: crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()),
    id: selectedItem.id,
    name: selectedItem.name,
    price: selectedItem.price,
    qty: modalQuantity,
    spice: selectedSpice,
    note
  });
  saveCart();
  closeModal("itemModal");
  openCart();
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  renderCart();
}

function renderCart() {
  const container = byId("cartItems");
  if (!cart.length) {
    container.innerHTML = '<div class="cart-empty"><div style="font-size:42px">🥘</div><b>Your basket is empty</b><p>Add a few Andhra favourites to get started.</p><a class="text-link" href="#menu" id="browseMenuLink">Browse menu →</a></div>';
  } else {
    container.innerHTML = cart.map((item, index) => `
      <div class="cart-row">
        <div><strong>${escapeHtml(item.name)}</strong><small>${item.qty} × ${money(item.price)} · ${escapeHtml(item.spice || "Regular")}${item.note ? " · " + escapeHtml(item.note) : ""}</small></div>
        <div class="cart-row-controls"><button type="button" data-cart-change="${index}" data-change="-1" aria-label="Remove one">−</button><span>${item.qty}</span><button type="button" data-cart-change="${index}" data-change="1" aria-label="Add one">+</button></div>
      </div>`).join("");
  }
  const subtotal = getSubtotal();
  const count = getCount();
  byId("cartSubtotal").textContent = money(subtotal);
  byId("cartTotal").textContent = money(subtotal);
  byId("navCartCount").textContent = String(count);
  byId("mobileCartSummary").textContent = count ? count + " item" + (count === 1 ? "" : "s") + " in your basket" : "Your basket is empty";
  byId("mobileCartTotal").textContent = money(subtotal);
  document.querySelectorAll("[data-order-type]").forEach(button => button.classList.toggle("active", button.dataset.orderType === orderType));
}

function adjustCart(index, change) {
  const item = cart[index];
  if (!item) return;
  item.qty += change;
  if (item.qty <= 0) cart.splice(index, 1);
  saveCart();
}

function openCart() {
  renderCart();
  byId("drawerBackdrop").classList.add("open");
  byId("cartDrawer").classList.add("open");
  byId("cartDrawer").setAttribute("aria-hidden", "false");
  document.body.classList.add("lock");
}
function closeCart() {
  byId("drawerBackdrop").classList.remove("open");
  byId("cartDrawer").classList.remove("open");
  byId("cartDrawer").setAttribute("aria-hidden", "true");
  if (!document.querySelector(".modal-backdrop.open")) document.body.classList.remove("lock");
}

function openCheckout() {
  if (!cart.length) {
    alert("Your basket is empty. Please add a dish first.");
    return;
  }
  closeCart();
  byId("checkoutOrderType").textContent = orderType + " order request";
  byId("addressField").hidden = orderType !== "Delivery";
  byId("customerAddress").required = orderType === "Delivery";
  byId("checkoutTotal").textContent = money(getSubtotal());
  openModal("checkoutModal");
}

function submitOrder(event) {
  event.preventDefault();
  if (!cart.length) return;
  const name = byId("customerName").value.trim();
  const phone = byId("customerPhone").value.trim();
  const address = byId("customerAddress").value.trim();
  const note = byId("orderNote").value.trim();
  const reference = "AD-" + Math.random().toString(36).slice(2, 8).toUpperCase();
  const itemLines = cart.map(item => {
    const option = item.spice ? " (" + item.spice + ")" : "";
    const special = item.note ? " — " + item.note : "";
    return item.qty + " × " + item.name + option + special + " — " + money(item.qty * item.price);
  }).join("\n");
  const message = [
    "Hello Andhra Deluxe, I would like to place an order request.",
    "Order reference: " + reference,
    "Order type: " + orderType,
    "Name: " + name,
    "Phone: " + phone,
    orderType === "Delivery" ? "Delivery address: " + address : "Collection requested",
    "",
    itemLines,
    "",
    "Subtotal: " + money(getSubtotal()),
    note ? "Order note: " + note : "",
    "",
    "Please confirm the items, availability, final fees and payment options."
  ].filter(Boolean).join("\n");
  const url = "https://wa.me/" + RESTAURANT_PHONE + "?text=" + encodeURIComponent(message);
  const opened = window.open(url, "_blank", "noopener,noreferrer");
  if (!opened) {
    alert("Please allow pop-ups to send your order on WhatsApp, or call the restaurant.");
    return;
  }
  localStorage.setItem("andhraDeluxeLastOrder", JSON.stringify({
    reference, createdAt: new Date().toISOString(), orderType, subtotal: getSubtotal()
  }));
  byId("trackRef").value = reference;
  cart = [];
  saveCart();
  closeModal("checkoutModal");
  byId("checkoutForm").reset();
  alert("Your order request is ready in WhatsApp. The restaurant must reply to confirm it.");
}

function submitTracking(event) {
  event.preventDefault();
  const reference = byId("trackRef").value.trim();
  const phone = byId("trackPhone").value.trim();
  const message = "Hello Andhra Deluxe, please share an update for order " + reference + ". My phone number is " + phone + ".";
  window.open("https://wa.me/" + RESTAURANT_PHONE + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
}

document.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add-item]");
  if (addButton) showItem(addButton.dataset.addItem);
  const categoryButton = event.target.closest("[data-category]");
  if (categoryButton) setCategory(categoryButton.dataset.category);
  const cartChange = event.target.closest("[data-cart-change]");
  if (cartChange) adjustCart(Number(cartChange.dataset.cartChange), Number(cartChange.dataset.change));
  const closeButton = event.target.closest("[data-close]");
  if (closeButton) closeModal(closeButton.dataset.close);
  if (event.target.id === "browseMenuLink") closeCart();
});

byId("menuSearch").addEventListener("input", event => {
  searchText = event.target.value.toLowerCase().trim();
  renderMenu();
});
byId("vegOnly").addEventListener("change", event => {
  vegOnly = event.target.checked;
  renderMenu();
});
document.querySelectorAll("[data-spice]").forEach(button => {
  button.addEventListener("click", () => {
    selectedSpice = button.dataset.spice;
    document.querySelectorAll("[data-spice]").forEach(option => option.classList.toggle("active", option === button));
  });
});
byId("modalMinus").addEventListener("click", () => updateModalQuantity(-1));
byId("modalPlus").addEventListener("click", () => updateModalQuantity(1));
byId("confirmAdd").addEventListener("click", addSelectedItem);
byId("openCartBtn").addEventListener("click", openCart);
byId("mobileCartBtn").addEventListener("click", openCart);
byId("closeCartBtn").addEventListener("click", closeCart);
byId("drawerBackdrop").addEventListener("click", closeCart);
byId("checkoutBtn").addEventListener("click", openCheckout);
byId("checkoutForm").addEventListener("submit", submitOrder);
byId("trackForm").addEventListener("submit", submitTracking);
document.querySelectorAll("[data-order-type]").forEach(button => {
  button.addEventListener("click", () => {
    orderType = button.dataset.orderType;
    renderCart();
  });
});
document.querySelectorAll(".faq-question").forEach(button => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const isOpen = item.classList.toggle("open");
    button.setAttribute("aria-expanded", String(isOpen));
    button.querySelector("span").textContent = isOpen ? "−" : "＋";
  });
});
document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
  backdrop.addEventListener("click", event => {
    if (event.target === backdrop) closeModal(backdrop.id);
  });
});
byId("menuToggle").addEventListener("click", () => {
  const expanded = byId("mainNav").classList.toggle("show");
  byId("menuToggle").setAttribute("aria-expanded", String(expanded));
});
document.querySelectorAll(".main-nav a").forEach(link => {
  link.addEventListener("click", () => {
    byId("mainNav").classList.remove("show");
    byId("menuToggle").setAttribute("aria-expanded", "false");
  });
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeCart();
    document.querySelectorAll(".modal-backdrop.open").forEach(modal => closeModal(modal.id));
  }
});
byId("year").textContent = String(new Date().getFullYear());

renderFeatured();
renderCategories();
renderMenu();
renderCart();
