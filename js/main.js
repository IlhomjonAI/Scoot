document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.querySelector(".header__toggle");
  const menuWrapper = document.querySelector(".header__menu-wrapper");
  const body = document.body;

  toggleBtn.addEventListener("click", () => {
    menuWrapper.classList.toggle("header__menu-wrapper--active");
    body.classList.toggle("menu-open");

    const isActive = menuWrapper.classList.contains(
      "header__menu-wrapper--active",
    );
    toggleBtn.setAttribute("aria-expanded", isActive);
  });
});