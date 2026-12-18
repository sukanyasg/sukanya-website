// Independent mobile menu and gallery; no internet or backend dependency.
document.addEventListener("DOMContentLoaded", () => {
  const menu = document.querySelector(".block-header__hamburger-menu");
  const dropdown = document.getElementById("site-mobile-nav");
  if (menu && dropdown) {
    const setMenu = (open) => {
      menu.setAttribute("aria-expanded", String(open));
      dropdown.classList.toggle("block-header-layout-mobile__dropdown--open", open);
    };
    menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
    dropdown.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  }
  const photos = [...document.querySelectorAll("[data-gallery-photo]")];
  if (!photos.length) return;
  const viewer = document.createElement("dialog");
  viewer.className = "photo-viewer";
  viewer.setAttribute("aria-label","Alaska photo viewer");
  viewer.innerHTML = '<img alt="Alaska travel photograph"><div class="photo-viewer-controls"><button type="button" data-prev>Previous</button><span aria-live="polite"></span><button type="button" data-next>Next</button><button type="button" data-close>Close</button></div>';
  document.body.append(viewer);
  let current = 0;
  function show(i) {
    current = (i + photos.length) % photos.length;
    const source = photos[current].querySelector("img");
    viewer.querySelector("img").src = source.src;
    viewer.querySelector("span").textContent = (current + 1) + " / " + photos.length;
    if (!viewer.open) viewer.showModal();
  }
  photos.forEach((photo, i) => {
    photo.addEventListener("click", () => show(i));
    photo.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(i); } });
  });
  viewer.querySelector("[data-prev]").addEventListener("click", () => show(current - 1));
  viewer.querySelector("[data-next]").addEventListener("click", () => show(current + 1));
  viewer.querySelector("[data-close]").addEventListener("click", () => viewer.close());
  viewer.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") show(current - 1); if (e.key === "ArrowRight") show(current + 1); });
});
