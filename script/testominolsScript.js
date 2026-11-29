(function () {
  const featuredNotes = [
    {
      author: "Sarah and Michael",
      origin: "Australia",
      content:
        "Waking up to the sunrise views across the mountain ridges was unforgettable. The traditional Nepali meals prepared by the family were authentic and generous, and we felt genuinely welcomed throughout our stay.",
    },
    {
      author: "Lisa",
      origin: "Netherlands",
      content:
        "The traditional stone architecture blends naturally into the hillside. Watching sunrise over the Annapurna range while drinking locally grown tea is a memory I will keep for a long time.",
    },
    {
      author: "Thomas",
      origin: "Switzerland",
      content:
        "A calm balance of day hikes and rest. The village trails challenged us just enough, and the quiet evenings by the fire with homemade snacks made Tangting feel like a second home.",
    },
    {
      author: "David",
      origin: "Canada",
      content:
        "As a solo traveler, I valued the warmth and ease at the homestay. Early morning tea overlooking the valley followed by a hearty breakfast started every day well.",
    },
  ];

  const stage = document.getElementById("testimonialContent");
  const counter = document.getElementById("testimonialCounter");
  const prevBtn = document.getElementById("testimonialPrev");
  const nextBtn = document.getElementById("testimonialNext");

  if (!stage) return;

  let index = 0;

  function formatIndex(n) {
    return String(n + 1).padStart(2, "0");
  }

  function renderNote(nextIndex, animate) {
    index = (nextIndex + featuredNotes.length) % featuredNotes.length;
    const note = featuredNotes[index];

    const applyContent = () => {
      stage.innerHTML = `
        <blockquote class="quote-text">${note.content}</blockquote>
        <div class="quote-meta">
          <div>
            <p class="review-author">${note.author}</p>
            <p class="caption">${note.origin}</p>
          </div>
          <span class="mono" style="color: var(--ink-muted)">5.0 / 5.0</span>
        </div>
      `;
      if (counter) {
        counter.textContent = `${formatIndex(index)} / ${String(
          featuredNotes.length
        ).padStart(2, "0")}`;
      }
      stage.style.opacity = "1";
    };

    if (!animate) {
      applyContent();
      return;
    }

    stage.style.opacity = "0";
    window.setTimeout(applyContent, 160);
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => renderNote(index - 1, true));
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => renderNote(index + 1, true));
  }

  renderNote(0, false);
})();
