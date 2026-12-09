const galleryImages = [
  {src:"https://www.zoopindia.com/_next/image?q=75&url=https%3A%2F%2Fmedia.zoopindia.com%2Fixigo-outlets-images%2Fi1626.webp&w=580",alt:"Crispy Peri Peri Gobi — Andhra Deluxe starter"},
  {src:"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto%2Cw_400/ijikwetfhsrraxk9cbl6",alt:"Andhra Chicken Curry — Andhra Deluxe main"},
  {src:"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto/FOOD_CATALOG/IMAGES/CMS/2025/11/19/2635e6b9-7e32-494a-897b-2eb34e5a392f_8108a509-090c-476b-9137-4bdb320dc6a1.jpg",alt:"Tangdi Kebab — Andhra Deluxe starter"}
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