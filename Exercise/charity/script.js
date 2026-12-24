const button = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

button.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  button.setAttribute("aria-expanded", String(open));
});

menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menu.classList.remove("open");
    button.setAttribute("aria-expanded", "false");
  }
});

document.getElementById("year").textContent = new Date().getFullYear();

// Headline and text follow the mouse or finger
const hero = document.querySelector(".hero");
const title = hero.querySelector("h1");
const intro = hero.querySelector("h1 + p");
const still = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

function move(x, y) {
  title.style.translate = `${x * 30}px ${y * 20}px`;
  intro.style.translate = `${x * 15}px ${y * 10}px`;
}

if (!still) {
  hero.addEventListener("pointermove", (e) => {
    const box = hero.getBoundingClientRect();

    move(
      (e.clientX - box.left) / box.width - 0.5,
      (e.clientY - box.top) / box.height - 0.5
    );
  });

  hero.addEventListener("pointerleave", () => move(0, 0));
}
