/* =====================================================================
   retlaanesrun.com — Küçük Prens: "Lütfen, Bana Bir Koyun Çiz!"
   Exclusively visitor-drawn sheep flock (no pre-seeded drawings)
===================================================================== */

(function () {
  const FLOCK_KEY = "retlaanesrun_sheep_flock_v2";

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  document.addEventListener("DOMContentLoaded", function () {
    const canvas = document.getElementById("sheep-canvas");
    const gallery = document.getElementById("sheep-gallery");
    const countEl = document.getElementById("sheep-count");
    const form = document.getElementById("sheep-form");
    const authorInput = document.getElementById("sheep-author");
    const noteInput = document.getElementById("sheep-note");
    const sizeSlider = document.getElementById("sheep-size");
    const undoBtn = document.getElementById("sheep-undo");
    const clearBtn = document.getElementById("sheep-clear");
    const eraserBtn = document.getElementById("sheep-eraser");
    const refreshBtn = document.getElementById("sheep-refresh-btn");
    const colorBtns = document.querySelectorAll(".sheep-color");

    if (!canvas || !gallery) return;

    const ctx = canvas.getContext("2d");
    const BG_COLOR = "#120e16";

    let drawing = false;
    let currentColor = "#f6eef0";
    let brushSize = 4;
    let isEraser = false;
    let hasDrawn = false;
    let history = [];

    function resetCanvas() {
      ctx.fillStyle = BG_COLOR;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      history = [];
      hasDrawn = false;
    }

    function saveHistory() {
      if (history.length > 25) history.shift();
      history.push(canvas.toDataURL("image/png"));
    }

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: (e.clientX - rect.left) * (canvas.width / rect.width),
        y: (e.clientY - rect.top) * (canvas.height / rect.height)
      };
    }

    canvas.addEventListener("pointerdown", function (e) {
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      saveHistory();
      drawing = true;
      hasDrawn = true;
      const pos = getPos(e);
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = isEraser ? BG_COLOR : currentColor;
      ctx.lineWidth = isEraser ? brushSize * 3 : brushSize;
      ctx.lineTo(pos.x + 0.1, pos.y + 0.1);
      ctx.stroke();
    });

    canvas.addEventListener("pointermove", function (e) {
      if (!drawing) return;
      const pos = getPos(e);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    });

    function endDraw() {
      if (!drawing) return;
      drawing = false;
      ctx.closePath();
    }

    canvas.addEventListener("pointerup", endDraw);
    canvas.addEventListener("pointercancel", endDraw);

    colorBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        isEraser = false;
        if (eraserBtn) eraserBtn.classList.remove("is-active");
        currentColor = btn.getAttribute("data-scolor") || "#f6eef0";
        colorBtns.forEach(function (b) { b.classList.toggle("is-active", b === btn); });
      });
    });

    if (eraserBtn) {
      eraserBtn.addEventListener("click", function () {
        isEraser = !isEraser;
        eraserBtn.classList.toggle("is-active", isEraser);
      });
    }

    if (sizeSlider) {
      sizeSlider.addEventListener("input", function () {
        brushSize = Number(sizeSlider.value);
      });
    }

    if (undoBtn) {
      undoBtn.addEventListener("click", function () {
        if (history.length === 0) return;
        const prev = history.pop();
        const img = new Image();
        img.onload = function () {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0);
        };
        img.src = prev;
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", resetCanvas);
    }

    function loadFlock() {
      try {
        const saved = JSON.parse(localStorage.getItem(FLOCK_KEY) || "null");
        if (Array.isArray(saved)) return saved;
      } catch (e) {
        // ignore
      }
      return [];
    }

    let flock = loadFlock();

    async function syncFlockFromCloud() {
      if (!window.Retla.cloud || !window.Retla.cloud.isEnabled()) return;
      try {
        const remote = await window.Retla.cloud.fetchSheep();
        if (Array.isArray(remote)) {
          flock = remote;
          try {
            localStorage.setItem(FLOCK_KEY, JSON.stringify(flock.slice(0, 60)));
          } catch (e) {
            // ignore
          }
          renderFlock();
        }
      } catch (err) {
        // Keep cached flock if offline
      }
    }

    function renderFlock() {
      if (countEl) countEl.textContent = String(flock.length);
      if (flock.length === 0) {
        gallery.innerHTML =
          '<div class="empty-community-box glass-card">Henüz sürüye eklenmiş bir koyun yok — yukarıdan kendi koyununu çizip ilk izi sen bırakabilirsin.</div>';
        return;
      }

      gallery.innerHTML = flock
        .map(function (item) {
          return (
            '<figure class="sheep-card glass-card">' +
              '<div class="sheep-img-wrap"><img src="' + item.img + '" alt="' + escapeHTML(item.author) + ' koyun çizimi" loading="lazy" /></div>' +
              '<figcaption class="sheep-caption">' +
                "<strong>" + escapeHTML(item.author) + "</strong>" +
                (item.note ? "<span>" + escapeHTML(item.note) + "</span>" : "") +
              "</figcaption>" +
            "</figure>"
          );
        })
        .join("");
    }

    if (refreshBtn) {
      refreshBtn.addEventListener("click", function () {
        syncFlockFromCloud();
      });
    }

    if (form) {
      form.addEventListener("submit", async function (e) {
        e.preventDefault();
        if (!hasDrawn) return;
        const author = (authorInput && authorInput.value.trim()) || "İsimsiz Çizer";
        const note = (noteInput && noteInput.value.trim()) || "Benim koyunum";
        // Compact WebP if supported, fallback to PNG (fast cloud upload)
        let dataUrl = canvas.toDataURL("image/webp", 0.85);
        if (!dataUrl || dataUrl.indexOf("data:image/webp") !== 0) {
          dataUrl = canvas.toDataURL("image/png");
        }

        const newSheep = { author: author, note: note, img: dataUrl };
        flock.unshift(newSheep);
        try {
          localStorage.setItem(FLOCK_KEY, JSON.stringify(flock.slice(0, 60)));
        } catch (err) {
          // ignore
        }

        if (authorInput) authorInput.value = "";
        if (noteInput) noteInput.value = "";
        resetCanvas();
        renderFlock();

        if (window.Retla.leaderboard && typeof window.Retla.leaderboard.recordSheep === "function") {
          window.Retla.leaderboard.recordSheep(author, note, dataUrl);
        }

        if (window.Retla.cloud && window.Retla.cloud.isEnabled()) {
          try {
            await window.Retla.cloud.insertSheep(newSheep);
            await syncFlockFromCloud();
          } catch (err) {
            // already rendered locally
          }
        }
      });
    }

    resetCanvas();
    renderFlock();
    syncFlockFromCloud();
  });
})();
