// Side-menu drawer (mobile).
const toggle = document.querySelector(".menu-toggle");
const backdrop = document.querySelector(".sidenav-backdrop");
const setNav = (open) => {
  document.body.classList.toggle("nav-open", open);
  toggle.setAttribute("aria-expanded", open);
  backdrop.hidden = !open;
  if (open) document.querySelector(".sidenav summary")?.focus();
};
toggle?.addEventListener("click", () => setNav(!document.body.classList.contains("nav-open")));
backdrop?.addEventListener("click", () => setNav(false));
document.querySelector(".sidenav__close")?.addEventListener("click", () => { setNav(false); toggle.focus(); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && document.body.classList.contains("nav-open")) { setNav(false); toggle.focus(); }
});

// Carousels: prev/next buttons scroll one slide; wrap around at the ends. Swipe/scroll works without JS.
document.querySelectorAll(".carousel").forEach((carousel) => {
  const track = carousel.querySelector(".carousel__track");
  const sign = getComputedStyle(track).direction === "rtl" ? -1 : 1; // RTL scrolls toward negative scrollLeft
  const go = (step) => {
    const pos = Math.abs(track.scrollLeft), max = track.scrollWidth - track.clientWidth;
    if (step > 0 && pos >= max - 2) return track.scrollTo({ left: 0, behavior: "smooth" });
    if (step < 0 && pos <= 2) return track.scrollTo({ left: sign * max, behavior: "smooth" });
    track.scrollBy({ left: sign * step * track.clientWidth, behavior: "smooth" });
  };
  carousel.querySelectorAll(".carousel__btn").forEach((btn) => {
    btn.hidden = false;
    btn.addEventListener("click", () => go(btn.classList.contains("carousel__btn--next") ? 1 : -1));
  });
});
