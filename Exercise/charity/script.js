
const menuButton = document.getElementById("menuBtn");
const menu = document.getElementById("menu");
const year = document.getElementById("year");
const hero = document.querySelector(".hero");
const title = hero.querySelector("h1");
const intro = hero.querySelector("p");

const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

// Display the current year.
year.textContent = new Date().getFullYear();

// Close the menu.
function closeMenu() {
  menu.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}

// Toggle the navigation menu.
menuButton.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

// Close menu after clicking a link.
menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    closeMenu();
  }
});

// Close menu using the Escape key.
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

// Move the heading slightly with pointer movement.
function moveHeadline(x, y) {
  title.style.translate = `${x * 30}px ${y * 20}px`;
  intro.style.translate = `${x * 15}px ${y * 10}px`;
}

// Pointer movement animation.
if (!reduceMotion) {
  hero.addEventListener("pointermove", (event) => {
    const bounds = hero.getBoundingClientRect();

    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    moveHeadline(x, y);
  });

  hero.addEventListener("pointerleave", () => {
    moveHeadline(0, 0);
  });
}
