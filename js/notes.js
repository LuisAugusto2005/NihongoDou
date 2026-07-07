(function () {
  const STORAGE_KEY = "nihongo-dou-notes-v1";
  const viewport = document.getElementById("viewport");
  const canvas = document.getElementById("canvas");
  const emptyState = document.getElementById("empty-state");
  const zoomLabel = document.getElementById("zoom-label");

  const params = new URLSearchParams(window.location.search);
  const activeEp = params.get("ep"); // ex: "ep01" — usado só para etiquetar novas notas

  let notes = loadNotes();
  let currentColor = "#efc3ce";

  // view = posição/zoom da câmera sobre o canvas
  let view = { x: 80, y: 60, scale: 1 };
  applyView();

  function loadNotes() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      console.warn("Não foi possível ler as anotações salvas:", e);
      return [];
    }
  }

  function saveNotes() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch (e) {
      console.warn("Não foi possível salvar as anotações:", e);
    }
  }

  function applyView() {
    canvas.style.transform = `translate(${view.x}px, ${view.y}px) scale(${view.scale})`;
    zoomLabel.textContent = Math.round(view.scale * 100) + "%";
  }

  function toCanvasCoords(clientX, clientY) {
    const rect = viewport.getBoundingClientRect();
    const x = (clientX - rect.left - view.x) / view.scale;
    const y = (clientY - rect.top - view.y) / view.scale;
    return { x, y };
  }

  function updateEmptyState() {
    emptyState.style.display = notes.length === 0 ? "block" : "none";
  }

  function createNote(x, y) {
    const note = {
      id: "n" + Date.now() + Math.random().toString(36).slice(2, 6),
      x: x - 105,
      y: y - 75,
      w: 210,
      h: 150,
      color: currentColor,
      text: "",
      ep: activeEp || null,
      tilt: (Math.random() * 4 - 2).toFixed(1),
    };
    notes.push(note);
    saveNotes();
    renderNote(note);
    updateEmptyState();
  }

  function deleteNote(id) {
    notes = notes.filter((n) => n.id !== id);
    saveNotes();
    const el = canvas.querySelector(`[data-id="${id}"]`);
    if (el) el.remove();
    updateEmptyState();
  }

  function renderNote(note) {
    const el = document.createElement("div");
    el.className = "sticky";
    el.dataset.id = note.id;
    el.style.left = note.x + "px";
    el.style.top = note.y + "px";
    el.style.width = note.w + "px";
    el.style.height = note.h + "px";
    el.style.background = note.color;
    el.style.setProperty("--tilt", note.tilt + "deg");

    const epLabel = note.ep ? note.ep : "nota";

    el.innerHTML = `
      <div class="sticky-head" data-drag-handle>
        <span>${epLabel}</span>
        <button class="delete" title="Excluir nota">✕</button>
      </div>
      <textarea placeholder="Escreva aqui...">${note.text}</textarea>
      <div class="resize-handle" title="Redimensionar">
        <svg width="14" height="14" viewBox="0 0 14 14"><path d="M13 1 L1 13 M13 7 L7 13 M13 13 L13 13" stroke="#3a3430" stroke-width="1.5"/></svg>
      </div>
    `;

    const textarea = el.querySelector("textarea");
    textarea.addEventListener("input", () => {
      note.text = textarea.value;
      saveNotes();
    });
    // Impede que digitar/selecionar texto dispare o arraste do quadro
    textarea.addEventListener("pointerdown", (e) => e.stopPropagation());

    el.querySelector(".delete").addEventListener("click", (e) => {
      e.stopPropagation();
      deleteNote(note.id);
    });

    makeDraggable(el, note);
    makeResizable(el, note);

    canvas.appendChild(el);
  }

  function makeDraggable(el, note) {
    const handle = el.querySelector("[data-drag-handle]");
    let dragging = false;
    let startX, startY, origX, origY;

    handle.addEventListener("pointerdown", (e) => {
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      origX = note.x;
      origY = note.y;
      handle.setPointerCapture(e.pointerId);
      e.stopPropagation();
    });

    handle.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = (e.clientX - startX) / view.scale;
      const dy = (e.clientY - startY) / view.scale;
      note.x = origX + dx;
      note.y = origY + dy;
      el.style.left = note.x + "px";
      el.style.top = note.y + "px";
    });

    function stop(e) {
      if (!dragging) return;
      dragging = false;
      saveNotes();
    }
    handle.addEventListener("pointerup", stop);
    handle.addEventListener("pointercancel", stop);
  }

  function makeResizable(el, note) {
    const handle = el.querySelector(".resize-handle");
    let resizing = false;
    let startX, startY, origW, origH;

    handle.addEventListener("pointerdown", (e) => {
      resizing = true;
      startX = e.clientX;
      startY = e.clientY;
      origW = note.w;
      origH = note.h;
      handle.setPointerCapture(e.pointerId);
      e.stopPropagation();
    });

    handle.addEventListener("pointermove", (e) => {
      if (!resizing) return;
      const dx = (e.clientX - startX) / view.scale;
      const dy = (e.clientY - startY) / view.scale;
      note.w = Math.max(140, origW + dx);
      note.h = Math.max(110, origH + dy);
      el.style.width = note.w + "px";
      el.style.height = note.h + "px";
    });

    function stop() {
      if (!resizing) return;
      resizing = false;
      saveNotes();
    }
    handle.addEventListener("pointerup", stop);
    handle.addEventListener("pointercancel", stop);
  }

  // --- Pan do quadro (arrastar área vazia) ---
  let panning = false;
  let panStartX, panStartY, viewStartX, viewStartY;

  viewport.addEventListener("pointerdown", (e) => {
    if (e.target !== viewport && e.target !== canvas && e.target !== emptyState) return;
    panning = true;
    viewport.classList.add("panning");
    panStartX = e.clientX;
    panStartY = e.clientY;
    viewStartX = view.x;
    viewStartY = view.y;
  });

  window.addEventListener("pointermove", (e) => {
    if (!panning) return;
    view.x = viewStartX + (e.clientX - panStartX);
    view.y = viewStartY + (e.clientY - panStartY);
    applyView();
  });

  window.addEventListener("pointerup", () => {
    panning = false;
    viewport.classList.remove("panning");
  });

  viewport.addEventListener("dblclick", (e) => {
    if (e.target !== viewport && e.target !== canvas && e.target !== emptyState) return;
    const { x, y } = toCanvasCoords(e.clientX, e.clientY);
    createNote(x, y);
  });

  // --- Zoom ---
  function zoomBy(factor, clientX, clientY) {
    const rect = viewport.getBoundingClientRect();
    const cx = clientX != null ? clientX - rect.left : rect.width / 2;
    const cy = clientY != null ? clientY - rect.top : rect.height / 2;
    const newScale = Math.min(2.5, Math.max(0.4, view.scale * factor));
    // mantém o ponto sob o cursor fixo ao dar zoom
    view.x = cx - ((cx - view.x) / view.scale) * newScale;
    view.y = cy - ((cy - view.y) / view.scale) * newScale;
    view.scale = newScale;
    applyView();
  }

  document.getElementById("zoom-in").addEventListener("click", () => zoomBy(1.15));
  document.getElementById("zoom-out").addEventListener("click", () => zoomBy(1 / 1.15));

  viewport.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.08 : 1 / 1.08;
      zoomBy(factor, e.clientX, e.clientY);
    },
    { passive: false }
  );

  document.getElementById("reset-view").addEventListener("click", () => {
    view = { x: 80, y: 60, scale: 1 };
    applyView();
  });

  // --- Toolbar: nova nota + cor ---
  document.getElementById("add-note").addEventListener("click", () => {
    const rect = viewport.getBoundingClientRect();
    const { x, y } = toCanvasCoords(rect.left + rect.width / 2, rect.top + rect.height / 2);
    createNote(x, y);
  });

  document.querySelectorAll(".swatch").forEach((sw) => {
    sw.addEventListener("click", () => {
      document.querySelectorAll(".swatch").forEach((s) => s.classList.remove("selected"));
      sw.classList.add("selected");
      currentColor = sw.dataset.color;
    });
  });

  // --- Render inicial ---
  notes.forEach(renderNote);
  updateEmptyState();
})();
