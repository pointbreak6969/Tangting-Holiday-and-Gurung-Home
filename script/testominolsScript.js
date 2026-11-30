(function () {
  const featuredReviews = [
    {
      author: "Raju Neupane",
      date: "a month ago",
      rating: "5.0",
      url: "https://share.google/5sdZijqs1tOArAGCZ",
      content:
        "My stay at Tangting Holiday and Gurung Home was a truly memorable experience. What I loved most was the peaceful atmosphere, beautiful surroundings, and the warm hospitality that made me feel genuinely welcomed. Waking up to the fresh mountain air, enjoying the quiet surroundings, and spending time with the local Gurung community made the stay feel very special.",
    },
    {
      author: "Rohan Dahal",
      date: "9 months ago",
      rating: "5.0",
      url: "https://share.google/ecYQ2hsBSxzoUnPJu",
      content:
        "Tangting Holiday and Gurung Home gave us a truly warm and humble hospitality experience in the lap of the Himalayas. The host family was very kind and welcoming, treating us like their own guests. The stay was simple and clean, with tasty local Gurung food. With beautiful Himalayan views and heartfelt hospitality, it was a peaceful and meaningful visit.",
    },
    {
      author: "Leanne",
      date: "4 weeks ago",
      rating: "5.0",
      url: "https://share.google/1BOwzXFP5KaxmIQgO",
      content:
        "Thank you for hosting me in Tangting. I couldn't find a place to stay and they were so kind to clear a room for me. Beautiful views and good food. Their son also showed me the waterfall and the village in the evening.",
    },
    {
      author: "mj j",
      date: "a year ago",
      rating: "5.0",
      url: "https://share.google/jLO3cwCwf2WoONkt8",
      content:
        "Everything you need is here. Mito food, warm living room, nice tea. When we were here there was fog with mist but also beautiful and mystic nature you can enjoy anyway. Feeling like home to stay. We could stay in a quiet room, had relaxing time after trekking from Sikles.",
    },
    {
      author: "Tom Giles",
      date: "Edited a year ago",
      rating: "5.0",
      url: "https://share.google/gsCMrt4QyTAs5hKJO",
      content:
        "The best place in Nepal. Very welcoming, incredible Nepalese food and fantastic location.",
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
    index = (nextIndex + featuredReviews.length) % featuredReviews.length;
    const review = featuredReviews[index];

    const applyContent = () => {
      stage.innerHTML = `
        <a
          href="${review.url}"
          target="_blank"
          rel="noopener noreferrer"
          class="quote-link"
          aria-label="Read ${review.author}'s review on Google"
        >
          <blockquote class="quote-text">${review.content}</blockquote>
          <div class="quote-meta">
            <div>
              <p class="review-author">${review.author}</p>
              <p class="caption">${review.date} · Google review</p>
            </div>
            <span class="quote-external">
              <span>${review.rating} / 5.0 · View on Google</span>
              <svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true">
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </span>
          </div>
        </a>
      `;
      if (counter) {
        counter.textContent = `${formatIndex(index)} / ${String(
          featuredReviews.length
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
