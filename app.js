const hero = document.querySelector(".hero");
const backLayer = document.querySelector(".hero__image--back");
const frontLayer = document.querySelector(".hero__image--front");
const title = document.querySelector(".hero h1");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (hero && backLayer && frontLayer && title && !reduceMotion.matches) {
  let scheduled = false;

  const updateParallax = () => {
    const bounds = hero.getBoundingClientRect();
    // Tie movement to actual scroll distance so it remains visible on tall viewports.
    const offset = Math.max(-120, Math.min(120, -bounds.top * 0.18));

    backLayer.style.transform = `translate3d(0, ${offset}px, 0) scale(1.18)`;
    frontLayer.style.transform = `translate3d(0, ${-offset * 0.65}px, 0) scale(1.1)`;
    title.style.transform = `translate3d(0, ${-offset * 0.85}px, 0)`;
    scheduled = false;
  };

  const onScroll = () => {
    if (!scheduled) {
      window.requestAnimationFrame(updateParallax);
      scheduled = true;
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  updateParallax();
}

const cards = [...document.querySelectorAll(".card")];
const filters = [...document.querySelectorAll(".filter-button")];
const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox__image");
const lightboxCaption = document.querySelector(".lightbox__caption");
let activeCardIndex = 0;
let previouslyFocused = null;

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    const category = filter.dataset.filter;
    filters.forEach((button) => {
      const active = button === filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    cards.forEach((card) => {
      card.hidden = category !== "all" && card.dataset.category !== category;
    });
  });
});

if (lightbox && lightboxImage && lightboxCaption) {
  const visibleCards = () => cards.filter((card) => !card.hidden);
  const showCard = (card) => {
    const image = card.querySelector("img");
    lightboxImage.src = card.dataset.full || image.currentSrc || image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = `${card.dataset.title} — ${card.dataset.description}`;
  };

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      activeCardIndex = visibleCards().indexOf(card);
      previouslyFocused = card;
      showCard(card);
      lightbox.showModal();
      lightbox.querySelector(".lightbox__close").focus();
    });
  });

  const moveLightbox = (direction) => {
    const current = visibleCards();
    if (!current.length) return;
    activeCardIndex = (activeCardIndex + direction + current.length) % current.length;
    showCard(current[activeCardIndex]);
  };

  lightbox.querySelector(".lightbox__close").addEventListener("click", () => lightbox.close());
  lightbox.querySelector(".lightbox__previous").addEventListener("click", () => moveLightbox(-1));
  lightbox.querySelector(".lightbox__next").addEventListener("click", () => moveLightbox(1));
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener("close", () => previouslyFocused?.focus());
  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") moveLightbox(-1);
    if (event.key === "ArrowRight") moveLightbox(1);
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());
