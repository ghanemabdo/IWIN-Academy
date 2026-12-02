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
