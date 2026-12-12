/* =====================================================================
   retlaanesrun.com — 8 × 15 (120 Kare) Tetris Blok Yerleştirme Yapbozu
   Exact 30-block physical board puzzle:
     - Uzun Çubuk (1x4): 4 Adet
     - Sağa Dönük L:     4 Adet
     - Sola Dönük L:     4 Adet
     - Kare (2x2):       5 Adet
     - Z Sağa Dönük:     4 Adet
     - Z Sola Dönük:     5 Adet
     - T Blok:           4 Adet
   Supports click-to-pick, drag-and-drop, rotate-while-moving (R / Space /
   ArrowUp / Right-click / Button), pick up placed pieces, Undo & Reset.
===================================================================== */

(function () {
  window.Retla = window.Retla || {};

  const COLS = 8;
  const ROWS = 15;
  const CELL = 34; // 272 x 510 canvas

  const PIECE_DEFS = [
    {
      id: "I",
      name: "Uzun Çubuk",
      sub: "4 Kare (1×4)",
      total: 4,
      color: "#b7bec8",
      border: "#e2e6ec",
      cells: [[0, 0], [1, 0], [2, 0], [3, 0]]
    },
    {
      id: "L",
      name: "Sağa Dönük L",
      sub: "4 Kare",
      total: 4,
      color: "#ebd3bc",
      border: "#fff0e2",
      cells: [[0, 0], [0, 1], [1, 1], [2, 1]]
    },
    {
      id: "J",
      name: "Sola Dönük L",
      sub: "4 Kare",
      total: 4,
      color: "#d9b78f",
      border: "#f6e0c5",
      cells: [[2, 0], [0, 1], [1, 1], [2, 1]]
    },
    {
      id: "O",
      name: "Kare",
      sub: "4 Kare (2×2)",
      total: 5,
      color: "#a77c5f",
      border: "#cfa78c",
      cells: [[0, 0], [1, 0], [0, 1], [1, 1]]
    },
    {
      id: "Z",
      name: "Z Sağa Dönük",
      sub: "4 Kare",
      total: 4,
      color: "#2cb5ae",
      border: "#7ee8e2",
      cells: [[0, 0], [1, 0], [1, 1], [2, 1]]
    },
    {
      id: "S",
      name: "Z Sola Dönük",
      sub: "4 Kare",
      total: 5,
      color: "#1c9895",
      border: "#68d8d5",
      cells: [[1, 0], [2, 0], [0, 1], [1, 1]]
    },
    {
      id: "T",
      name: "T Blok",
      sub: "4 Kare",
      total: 4,
      color: "#f2ebee",
      border: "#ffffff",
      cells: [[1, 0], [0, 1], [1, 1], [2, 1]]
    }
  ];

  const DEF_MAP = {};
  PIECE_DEFS.forEach(function (d) { DEF_MAP[d.id] = d; });

  function normalizeCells(cells) {
    let minX = Infinity, minY = Infinity;
    cells.forEach(function (c) {
      if (c[0] < minX) minX = c[0];
      if (c[1] < minY) minY = c[1];
    });
    return cells.map(function (c) {
      return [c[0] - minX, c[1] - minY];
    });
  }

  function rotateCellsCW(cells) {
    // (x, y) -> (-y, x) then normalize
    return normalizeCells(cells.map(function (c) {
      return [-c[1], c[0]];
    }));
  }

  function rotateCellsCCW(cells) {
    // (x, y) -> (y, -x) then normalize
    return normalizeCells(cells.map(function (c) {
      return [c[1], -c[0]];
    }));
  }

  function getBounds(cells) {
    let maxX = 0, maxY = 0;
    cells.forEach(function (c) {
      if (c[0] > maxX) maxX = c[0];
      if (c[1] > maxY) maxY = c[1];
    });
    return { w: maxX + 1, h: maxY + 1 };
  }

  class TetrisPackingPuzzle {
    constructor() {
      this.canvas = document.getElementById("tp-canvas");
      this.trayEl = document.getElementById("tp-tray");
      this.activeCanvas = document.getElementById("tp-active-canvas");
      this.activeNameEl = document.getElementById("tp-active-name");
      this.countEl = document.getElementById("tp-placed-count");
      this.squaresEl = document.getElementById("tp-squares-count");
      this.statusEl = document.getElementById("tp-status-msg");
      this.winBanner = document.getElementById("tp-win-banner");

      if (!this.canvas || !this.trayEl) return;

      this.ctx = this.canvas.getContext("2d");
      this.activeCtx = this.activeCanvas ? this.activeCanvas.getContext("2d") : null;

      this.remaining = {};
      this.placed = []; // { uid, type, cells, gx, gy }
      this.history = [];
      this.nextUid = 1;

      // Currently carried piece (via click OR drag)
      this.selected = null; // { type, cells }
      this.hoverCell = null; // { gx, gy }
      this.isDragging = false;

      this.resetState();
      this.bindEvents();
      this.renderAll();
    }

    resetState() {
      PIECE_DEFS.forEach((d) => {
        this.remaining[d.id] = d.total;
      });
      this.placed = [];
      this.history = [];
      this.selected = null;
      this.hoverCell = null;
      this.isDragging = false;
      if (this.winBanner) this.winBanner.hidden = true;
    }

    snapshotForUndo() {
      this.history.push({
        remaining: Object.assign({}, this.remaining),
        placed: this.placed.map((p) => ({
          uid: p.uid,
          type: p.type,
          cells: p.cells.map((c) => c.slice()),
          gx: p.gx,
          gy: p.gy
        }))
      });
      if (this.history.length > 60) this.history.shift();
    }

    undo() {
      if (this.history.length === 0) return;
      const prev = this.history.pop();
      this.remaining = prev.remaining;
      this.placed = prev.placed;
      this.selected = null;
      if (this.winBanner) this.winBanner.hidden = true;
      this.renderAll();
    }

    selectFromTray(typeId, startDrag) {
      if ((this.remaining[typeId] || 0) <= 0) return;
      // If we were already holding a piece from somewhere else, just switch selection cleanly
      this.selected = {
        type: typeId,
        cells: normalizeCells(DEF_MAP[typeId].cells.map((c) => c.slice()))
      };
      this.isDragging = Boolean(startDrag);
      this.setStatus(DEF_MAP[typeId].name + " seçildi — döndürmek için R, Boşluk veya Sağ Tık kullan!");
      this.renderAll();
    }

    rotateSelected(dir) {
      if (!this.selected) return;
      this.selected.cells = dir < 0
        ? rotateCellsCCW(this.selected.cells)
        : rotateCellsCW(this.selected.cells);
      this.drawActivePreview();
      this.drawBoard();
    }

    cancelSelection() {
      if (!this.selected) return;
      this.selected = null;
      this.isDragging = false;
      this.setStatus("Bir parça seçip 8×15 alana yerleştir.");
      this.renderAll();
    }

    getAnchorForHover(cells, hover) {
      if (!hover) return null;
      const b = getBounds(cells);
      const ax = Math.round(hover.gx - (b.w - 1) / 2);
      const ay = Math.round(hover.gy - (b.h - 1) / 2);
      return { gx: ax, gy: ay };
    }

    buildOccupancyMap() {
      const grid = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
      this.placed.forEach((p) => {
        p.cells.forEach((c) => {
          const x = p.gx + c[0];
          const y = p.gy + c[1];
          if (y >= 0 && y < ROWS && x >= 0 && x < COLS) {
            grid[y][x] = p;
          }
        });
      });
      return grid;
    }

    canPlaceAt(cells, gx, gy) {
      const grid = this.buildOccupancyMap();
      for (let i = 0; i < cells.length; i++) {
        const x = gx + cells[i][0];
        const y = gy + cells[i][1];
        if (x < 0 || x >= COLS || y < 0 || y >= ROWS) return false;
        if (grid[y][x] !== null) return false;
      }
      return true;
    }

    tryPlaceAtHover() {
      if (!this.selected || !this.hoverCell) return false;
      const anchor = this.getAnchorForHover(this.selected.cells, this.hoverCell);
      if (!anchor || !this.canPlaceAt(this.selected.cells, anchor.gx, anchor.gy)) {
        this.setStatus("Bu alana sığmıyor — R / Sağ Tık ile parçayı döndürebilirsin.");
        return false;
      }

      this.snapshotForUndo();
      const typeId = this.selected.type;
      this.placed.push({
        uid: this.nextUid++,
        type: typeId,
        cells: this.selected.cells.map((c) => c.slice()),
        gx: anchor.gx,
        gy: anchor.gy
      });
      this.remaining[typeId] -= 1;

      // Auto-keep same piece type if more remain & user wasn't dragging, else clear
      if (this.remaining[typeId] > 0 && !this.isDragging) {
        this.selected = {
          type: typeId,
          cells: this.selected.cells.map((c) => c.slice())
        };
      } else {
        this.selected = null;
      }
      this.isDragging = false;

      if (this.placed.length === 30) {
        this.selected = null;
        this.setStatus("✦ TEBRİKLER! 30 bloğun tamamını eksiksiz yerleştirdin!");
        if (this.winBanner) this.winBanner.hidden = false;
        if (typeof window.Retla.unlockVirtue === "function") {
          window.Retla.unlockVirtue("tetris");
        }
        if (window.Retla.leaderboard && typeof window.Retla.leaderboard.recordPacking === "function") {
          window.Retla.leaderboard.recordPacking(30, true);
        }
      } else {
        this.setStatus("Yerleştirildi! (" + this.placed.length + " / 30 blok)");
        if (window.Retla.leaderboard && typeof window.Retla.leaderboard.recordPacking === "function") {
          window.Retla.leaderboard.recordPacking(this.placed.length, false);
        }
      }

      this.renderAll();
      return true;
    }

    pickUpPlacedAt(gx, gy, returnOnly) {
      const grid = this.buildOccupancyMap();
      if (gy < 0 || gy >= ROWS || gx < 0 || gx >= COLS) return false;
      const target = grid[gy][gx];
      if (!target) return false;

      this.snapshotForUndo();
      this.placed = this.placed.filter((p) => p.uid !== target.uid);
      this.remaining[target.type] += 1;
      if (this.winBanner) this.winBanner.hidden = true;

      if (!returnOnly) {
        this.selected = {
          type: target.type,
          cells: target.cells.map((c) => c.slice())
        };
        this.setStatus(DEF_MAP[target.type].name + " geri alındı — yeniden yerleştir veya R ile döndür.");
      } else {
        this.setStatus(DEF_MAP[target.type].name + " blok listesine geri konuldu.");
      }

      this.renderAll();
      return true;
    }

    setStatus(msg) {
      if (this.statusEl) this.statusEl.textContent = msg;
    }

    getCellFromPointer(e) {
      const rect = this.canvas.getBoundingClientRect();
      const scaleX = this.canvas.width / rect.width;
      const scaleY = this.canvas.height / rect.height;
      const x = (e.clientX - rect.left) * scaleX;
      const y = (e.clientY - rect.top) * scaleY;
      const gx = Math.floor(x / CELL);
      const gy = Math.floor(y / CELL);
      if (gx < 0 || gx >= COLS || gy < 0 || gy >= ROWS) return null;
      return { gx: gx, gy: gy };
    }

    drawBevelCell(ctx, px, py, size, color, borderColor, alpha) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(px + 1.5, py + 1.5, size - 3, size - 3, 5);
      } else {
        ctx.rect(px + 1.5, py + 1.5, size - 3, size - 3);
      }
      ctx.fill();

      // Tactile 3D block bevel
      ctx.fillStyle = "rgba(255,255,255,0.28)";
      ctx.fillRect(px + 4, py + 3, size - 8, 4);
      ctx.fillStyle = "rgba(0,0,0,0.22)";
      ctx.fillRect(px + 4, py + size - 6, size - 8, 3);

      ctx.strokeStyle = borderColor || "rgba(255,255,255,0.35)";
      ctx.lineWidth = 1;
      ctx.strokeRect(px + 2, py + 2, size - 4, size - 4);
      ctx.restore();
    }

    drawBoard() {
      const ctx = this.ctx;
      // Clean recessed puzzle tray bed
      ctx.fillStyle = "#16121b";
      ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

      // Subtle 8x15 engraved square grid
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          ctx.fillStyle = (r + c) % 2 === 0 ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.015)";
          ctx.fillRect(c * CELL + 1, r * CELL + 1, CELL - 2, CELL - 2);
          ctx.strokeStyle = "rgba(227, 168, 154, 0.12)";
          ctx.lineWidth = 1;
          ctx.strokeRect(c * CELL + 0.5, r * CELL + 0.5, CELL - 1, CELL - 1);
        }
      }

      // Draw all placed pieces
      this.placed.forEach((p) => {
        const def = DEF_MAP[p.type];
        p.cells.forEach((c) => {
          const px = (p.gx + c[0]) * CELL;
          const py = (p.gy + c[1]) * CELL;
          this.drawBevelCell(ctx, px, py, CELL, def.color, def.border, 1);
        });
      });

      // Draw live snapped ghost preview for carried piece
      if (this.selected && this.hoverCell) {
        const anchor = this.getAnchorForHover(this.selected.cells, this.hoverCell);
        const valid = this.canPlaceAt(this.selected.cells, anchor.gx, anchor.gy);
        const def = DEF_MAP[this.selected.type];
        const ghostColor = valid ? def.color : "#cf5161";
        const ghostBorder = valid ? "#8fe085" : "#ff8895";

        this.selected.cells.forEach((c) => {
          const x = anchor.gx + c[0];
          const y = anchor.gy + c[1];
          if (x >= 0 && x < COLS && y >= 0 && y < ROWS) {
            this.drawBevelCell(ctx, x * CELL, y * CELL, CELL, ghostColor, ghostBorder, valid ? 0.68 : 0.52);
          }
        });
      }
    }

    drawMiniShape(canvas, cells, color, border) {
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const b = getBounds(cells);
      const s = Math.min(18, Math.floor((canvas.width - 8) / Math.max(b.w, 1)), Math.floor((canvas.height - 8) / Math.max(b.h, 1)));
      const ox = (canvas.width - b.w * s) / 2;
      const oy = (canvas.height - b.h * s) / 2;

      cells.forEach((c) => {
        this.drawBevelCell(ctx, ox + c[0] * s, oy + c[1] * s, s, color, border, 1);
      });
    }

    drawActivePreview() {
      if (!this.activeCtx || !this.activeCanvas) return;
      this.activeCtx.clearRect(0, 0, this.activeCanvas.width, this.activeCanvas.height);

      if (!this.selected) {
        if (this.activeNameEl) this.activeNameEl.textContent = "Parça seçilmedi";
        return;
      }

      const def = DEF_MAP[this.selected.type];
      if (this.activeNameEl) this.activeNameEl.textContent = def.name + " (" + this.remaining[def.id] + " kaldı)";
      this.drawMiniShape(this.activeCanvas, this.selected.cells, def.color, def.border);
    }

    renderTray() {
      this.trayEl.innerHTML = "";
      PIECE_DEFS.forEach((def) => {
        const left = this.remaining[def.id];
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "tp-piece-card" +
          (this.selected && this.selected.type === def.id ? " is-selected" : "") +
          (left === 0 ? " is-empty" : "");
        btn.disabled = left === 0;

        const miniCanvas = document.createElement("canvas");
        miniCanvas.width = 76;
        miniCanvas.height = 44;
        miniCanvas.className = "tp-mini-canvas";
        this.drawMiniShape(miniCanvas, def.cells, def.color, def.border);

        const info = document.createElement("div");
        info.className = "tp-piece-info";
        info.innerHTML = "<strong>" + def.name + "</strong>";

        const badge = document.createElement("span");
        badge.className = "tp-piece-count";
        badge.textContent = left + " / " + def.total;

        btn.appendChild(miniCanvas);
        btn.appendChild(info);
        btn.appendChild(badge);

        // Support BOTH click-to-pick AND press-and-drag directly onto the board!
        btn.addEventListener("pointerdown", () => {
          this.selectFromTray(def.id, true);
        });
        btn.addEventListener("click", () => {
          this.selectFromTray(def.id, false);
        });

        this.trayEl.appendChild(btn);
      });
    }

    updateStats() {
      if (this.countEl) this.countEl.textContent = this.placed.length + " / 30";
      if (this.squaresEl) this.squaresEl.textContent = Math.round((this.placed.length / 30) * 100) + "%";
    }

    renderAll() {
      this.updateStats();
      this.renderTray();
      this.drawActivePreview();
      this.drawBoard();
    }

    bindEvents() {
      // Board hover & drag tracking
      this.canvas.addEventListener("pointermove", (e) => {
        this.hoverCell = this.getCellFromPointer(e);
        this.drawBoard();
      });

      this.canvas.addEventListener("pointerleave", () => {
        this.hoverCell = null;
        this.drawBoard();
      });

      // Drop when dragging from tray onto board
      window.addEventListener("pointerup", (e) => {
        if (!this.isDragging) return;
        const cell = this.getCellFromPointer(e);
        if (cell) {
          this.hoverCell = cell;
          this.tryPlaceAtHover();
        } else {
          // Released outside board: stay selected in click-to-place mode!
          this.isDragging = false;
        }
      });

      // Click on board: place carried piece OR pick up existing piece
      this.canvas.addEventListener("click", (e) => {
        const cell = this.getCellFromPointer(e);
        if (!cell) return;
        this.hoverCell = cell;

        if (this.selected) {
          this.tryPlaceAtHover();
        } else {
          this.pickUpPlacedAt(cell.gx, cell.gy, false);
        }
      });

      // Right-click on board: rotate carried piece OR return placed piece to tray
      this.canvas.addEventListener("contextmenu", (e) => {
        e.preventDefault();
        if (this.selected) {
          this.rotateSelected(1);
        } else {
          const cell = this.getCellFromPointer(e);
          if (cell) this.pickUpPlacedAt(cell.gx, cell.gy, true);
        }
      });

      // Toolbar buttons
      const rotCW = document.getElementById("tp-rotate-cw");
      const rotCCW = document.getElementById("tp-rotate-ccw");
      const cancelBtn = document.getElementById("tp-cancel-btn");
      const undoBtn = document.getElementById("tp-undo-btn");
      const clearBtn = document.getElementById("tp-clear-btn");

      if (rotCW) rotCW.addEventListener("click", () => this.rotateSelected(1));
      if (rotCCW) rotCCW.addEventListener("click", () => this.rotateSelected(-1));
      if (cancelBtn) cancelBtn.addEventListener("click", () => this.cancelSelection());
      if (undoBtn) undoBtn.addEventListener("click", () => this.undo());
      if (clearBtn) {
        clearBtn.addEventListener("click", () => {
          this.resetState();
          this.setStatus("Tahta temizlendi. 30 bloğun tamamı hazır!");
          this.renderAll();
        });
      }

      // Keyboard rotation while moving/carrying a piece!
      window.addEventListener("keydown", (e) => {
        const tag = (e.target && e.target.tagName || "").toUpperCase();
        if (tag === "INPUT" || tag === "TEXTAREA") return;
        if (window.Retla.activeTetrisTab !== "puzzle") return;
        if (!this.selected) return;

        if (e.key === "r" || e.key === "R" || e.key === "ArrowUp" || e.key === "ArrowRight" || e.key === " ") {
          e.preventDefault();
          this.rotateSelected(1);
        } else if (e.key === "q" || e.key === "Q" || e.key === "ArrowLeft") {
          e.preventDefault();
          this.rotateSelected(-1);
        } else if (e.key === "Escape") {
          this.cancelSelection();
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    window.Retla.tetrisPacking = new TetrisPackingPuzzle();
  });
})();
