(function () {
  const section = document.getElementById("path-section");

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function renderVideo(video, index) {
    const details = document.createElement("details");
    details.className = "stone-card";
    if (index === 0) details.open = true;

    const tagsHtml = video.tags
      .map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`)
      .join("");

    details.innerHTML = `
      <summary>
        <div class="stone-titles">
          <span class="jp">${escapeHtml(video.titleJp)}</span>
          <span class="pt">${escapeHtml(video.titlePt)}</span>
        </div>
        <div class="stone-meta">
          <span>${escapeHtml(video.level)}</span>
          <span>${escapeHtml(video.duration)}</span>
        </div>
      </summary>
      <div class="stone-body">
        <div class="video-embed">
          <iframe
            src="https://www.youtube.com/embed/${encodeURIComponent(video.youtubeId)}"
            title="${escapeHtml(video.titleJp)}"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
            loading="lazy"
          ></iframe>
        </div>
        <div class="tag-row">${tagsHtml}</div>
        <p class="synopsis">${escapeHtml(video.synopsis)}</p>
        <div class="stone-actions">
          <a class="notes-link-btn" href="notes.html?ep=${encodeURIComponent(video.id)}">
            ✎ Abrir anotações deste episódio
          </a>
        </div>
      </div>
    `;

    const wrapper = document.createElement("div");
    wrapper.className = "stone";
    wrapper.innerHTML = `<div class="stone-marker">${video.number}</div>`;
    wrapper.appendChild(details);
    return wrapper;
  }

  VIDEOS.forEach((video, i) => {
    section.appendChild(renderVideo(video, i));
  });

  // Pétalas ambientes, discretas e poucas (respeita prefers-reduced-motion via CSS)
  const hero = document.querySelector(".hero");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (hero && !reduceMotion) {
    const petals = ["🌸", "🌸", "🌸", "🌸"];
    petals.forEach((p, i) => {
      const el = document.createElement("span");
      el.className = "petal";
      el.textContent = p;
      el.style.left = 10 + i * 22 + Math.random() * 10 + "%";
      el.style.animationDelay = i * 3.2 + "s";
      el.style.animationDuration = 12 + Math.random() * 6 + "s";
      hero.appendChild(el);
    });
  }
})();
