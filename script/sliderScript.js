(function () {
  const slides = Array.from(document.querySelectorAll("[data-hero-slide]"));
  const tabs = Array.from(document.querySelectorAll("[data-scene-tab]"));

  if (!slides.length || !tabs.length) return;

  let activeIndex = 0;

  function showSlide(index) {
    const safeIndex = (index + slides.length) % slides.length;
    activeIndex = safeIndex;

    slides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === safeIndex);
      slide.setAttribute("aria-hidden", String(i !== safeIndex));
    });

    tabs.forEach((tab, i) => {
      const selected = i === safeIndex;
      tab.classList.toggle("is-active", selected);
      tab.setAttribute("aria-selected", String(selected));
    });
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => showSlide(index));
    tab.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        const next = (index + 1) % tabs.length;
        showSlide(next);
        tabs[next].focus();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        const prev = (index - 1 + tabs.length) % tabs.length;
        showSlide(prev);
        tabs[prev].focus();
      }
    });
  });

  showSlide(0);
})();
