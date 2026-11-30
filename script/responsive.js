(function () {
  const toggleBtn = document.querySelector("[data-menu-toggle]");
  const drawer = document.querySelector("[data-mobile-drawer]");

  if (toggleBtn && drawer) {
    const openIcon = toggleBtn.querySelector("[data-icon-open]");
    const closeIcon = toggleBtn.querySelector("[data-icon-close]");

    const setMenuState = (isOpen) => {
      drawer.classList.toggle("is-open", isOpen);
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      if (openIcon && closeIcon) {
        if (isOpen) {
          openIcon.setAttribute("hidden", "");
          closeIcon.removeAttribute("hidden");
        } else {
          openIcon.removeAttribute("hidden");
          closeIcon.setAttribute("hidden", "");
        }
      }
    };

    toggleBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      const currentlyOpen = drawer.classList.contains("is-open");
      setMenuState(!currentlyOpen);
    });

    document.addEventListener("click", (event) => {
      if (
        drawer.classList.contains("is-open") &&
        !drawer.contains(event.target) &&
        !toggleBtn.contains(event.target)
      ) {
        setMenuState(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) {
        setMenuState(false);
        toggleBtn.focus();
      }
    });
  }

  document.querySelectorAll(".call").forEach((button) => {
    button.addEventListener("click", () => {
      window.location.href = "tel:+9779856028827";
    });
  });
})();
