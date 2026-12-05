// Page behavior: filters project cards by area, gives visible cards one of three colors in turn, slides the photo gallery, switches themes, reveals blocks on scroll and fills the scroll progress bar.

const cards = [...document.querySelectorAll(".card[data-area]")];

// Cycling three colors over the visible cards, so neighbors never share a color in one or two columns.
function paintCards() {
  cards.filter((card) => !card.hidden).forEach((card, i) => (card.dataset.tone = String((i % 3) + 1)));
}

// Showing only the cards of the chosen area, then repainting the visible ones.
document.querySelectorAll(".seg button").forEach((button) => {
  button.addEventListener("click", () => {
    const area = button.dataset.area;
    button.parentElement.querySelectorAll("button").forEach((otherButton) => otherButton.setAttribute("aria-pressed", String(otherButton === button)));
    cards.forEach((card) => (card.hidden = area !== "all" && card.dataset.area !== area));
    paintCards();
  });
});
paintCards();

// Switching the theme and remembering the choice for the next visit.
document.querySelector(".theme").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("theme", next);
});

// Raising blocks in when they enter the screen and dropping them back when they leave, so the effect plays scrolling down and up.
const reveal = new IntersectionObserver(
  (entries) => entries.forEach((entry) => entry.target.classList.toggle("is-in", entry.isIntersecting)),
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
);
document.querySelectorAll(".reveal").forEach((element) => reveal.observe(element));

// Filling the top progress bar in proportion to how far the page has scrolled.
const progressBar = document.querySelector(".progress");
function fillProgressBar() {
  const maxScroll = document.documentElement.scrollHeight - innerHeight;
  progressBar.style.transform = `scaleX(${maxScroll > 0 ? scrollY / maxScroll : 0})`;
}
addEventListener("scroll", fillProgressBar, { passive: true });
addEventListener("resize", fillProgressBar);
fillProgressBar();

// Moving the gallery one photo forward or back, and returning to the first photo after the last one.
const gallery = document.querySelector(".gallery");
function slideGallery(step) {
  const photos = [...gallery.children];
  const current = photos.findIndex((photo) => photo.offsetLeft >= gallery.scrollLeft - 2);
  const atEnd = gallery.scrollLeft + gallery.clientWidth >= gallery.scrollWidth - 2;
  const target = step > 0 && atEnd ? 0 : Math.min(Math.max(current + step, 0), photos.length - 1);
  gallery.scrollTo({ left: photos[target].offsetLeft, behavior: "smooth" });
}
document.querySelectorAll(".gallery-step").forEach((button) => button.addEventListener("click", () => slideGallery(Number(button.dataset.step))));

// Advancing the gallery by itself every four seconds, paused while the visitor points at it or focuses it, and off for reduced motion.
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
let galleryPaused = false;
const galleryArea = gallery.parentElement;
galleryArea.addEventListener("pointerenter", () => (galleryPaused = true));
galleryArea.addEventListener("pointerleave", () => (galleryPaused = false));
galleryArea.addEventListener("focusin", () => (galleryPaused = true));
galleryArea.addEventListener("focusout", () => (galleryPaused = false));
setInterval(() => reducedMotion || galleryPaused || slideGallery(1), 4000);
