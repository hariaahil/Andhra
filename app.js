const galleryImages = [
  {src:"https://simplysouthindia.web.app/images/Gallery/simply-south-menu-item-2.jpg",alt:"South Indian food spread"},
  {src:"https://jaiindiankitchen.com/media/products/masala-dosa-jai-indian-kitchen.jpeg",alt:"Masala dosa with sambar and chutney"},
  {src:"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Cc_fit/FOOD_CATALOG/IMAGES/CMS/2025/10/7/f27006ea-2afd-4422-930d-396e00040874_beb733e4-0990-4fdd-b684-8f995b022bf4.jpg",alt:"Indian chicken curry"}
];
const image = document.getElementById("galleryImage");
const dots = [...document.querySelectorAll("[data-gallery-index]")];
let galleryIndex = 0;
function showGallery(index){
  galleryIndex = (index + galleryImages.length) % galleryImages.length;
  image.src = galleryImages[galleryIndex].src;
  image.alt = galleryImages[galleryIndex].alt;
  dots.forEach((dot,i)=>dot.classList.toggle("active",i===galleryIndex));
}
document.getElementById("galleryPrev").addEventListener("click",()=>showGallery(galleryIndex-1));
document.getElementById("galleryNext").addEventListener("click",()=>showGallery(galleryIndex+1));
dots.forEach(dot=>dot.addEventListener("click",()=>showGallery(Number(dot.dataset.galleryIndex))));
const menuToggle=document.getElementById("menuToggle");
const nav=document.getElementById("mainNav");
menuToggle.addEventListener("click",()=>{
  const open=nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(open));
  menuToggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");
});
document.querySelectorAll(".home-nav a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false")}));
document.getElementById("year").textContent=String(new Date().getFullYear());