const gallerySlides = [
  {src:"https://images.pexels.com/photos/16020573/pexels-photo-16020573.jpeg?auto=compress&cs=tinysrgb&w=1400",alt:"Chicken biryani served on a traditional platter"},
  {src:"https://images.pexels.com/photos/35351659/pexels-photo-35351659.jpeg?auto=compress&cs=tinysrgb&w=1400",alt:"South Indian dosa with chutney"},
  {src:"https://images.pexels.com/photos/35532821/pexels-photo-35532821.jpeg?auto=compress&cs=tinysrgb&w=1400",alt:"Indian chicken curry"}
];
const byId = id => document.getElementById(id);
let activeSlide = 0;

function showSlide(index) {
  activeSlide = (index + gallerySlides.length) % gallerySlides.length;
  const image = byId("galleryImage");
  image.src = gallerySlides[activeSlide].src;
  image.alt = gallerySlides[activeSlide].alt;
  document.querySelectorAll("#galleryDots button").forEach((dot, dotIndex) => {
    dot.classList.toggle("active", dotIndex === activeSlide);
    dot.setAttribute("aria-current", dotIndex === activeSlide ? "true" : "false");
  });
}

function setDrawer(open) {
  byId("mobileDrawer").classList.toggle("open", open);
  byId("drawerShade").classList.toggle("open", open);
  byId("mobileDrawer").setAttribute("aria-hidden", String(!open));
  byId("openMenu").setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("drawer-open", open);
}

byId("openMenu").addEventListener("click", () => setDrawer(true));
byId("closeMenu").addEventListener("click", () => setDrawer(false));
byId("drawerShade").addEventListener("click", () => setDrawer(false));
document.querySelectorAll(".mobile-drawer a").forEach(link => {
  link.addEventListener("click", () => setDrawer(false));
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") setDrawer(false);
});

byId("galleryDots").innerHTML = gallerySlides.map((slide, index) =>
  '<button type="button" aria-label="Show gallery photo ' + (index + 1) + '" data-slide="' + index + '"></button>'
).join("");
byId("galleryDots").addEventListener("click", event => {
  const button = event.target.closest("[data-slide]");
  if (button) showSlide(Number(button.dataset.slide));
});
byId("galleryPrev").addEventListener("click", () => showSlide(activeSlide - 1));
byId("galleryNext").addEventListener("click", () => showSlide(activeSlide + 1));
showSlide(0);
byId("year").textContent = String(new Date().getFullYear());
