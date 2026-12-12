/* =====================================================================
   retlaanesrun.com — Classic Tetris (Erdem Satırları)
   Upgraded with Hold Piece mechanic (C key / Yedek Parça slot)
===================================================================== */

(function () {
  window.Retla = window.Retla || {};

  const COLS = 10;
  const ROWS = 18;
  const CELL = 30;
  const TARGET_WORD = "İNSAN";

  const SHAPES = {
    I: {
      color: "#e3a89a",
      matrix: [
        [0, 0, 0, 0],
        [1, 1, 1, 1],
        [0, 0, 0, 0],
        [0, 0, 0, 0]
      ]
    },
    O: {
      color: "#dda8b5",
      matrix: [
        [1, 1],
        [1, 1]
      ]
    },
    S: {
      color: "#7d9155",
      matrix: [
        [0, 1, 1],
        [1, 1, 0],
        [0, 0, 0]
      ]
    },
    L: {
      color: "#ebb950",
      matrix: [
        [0, 0, 1],
        [1, 1, 1],
        [0, 0, 0]
      ]
    },
    J: {
      color: "#4e86b4",
      matrix: [
        [1, 0, 0],
        [1, 1, 1],
        [0, 0, 0]
      ]
    },
    Z: {
      color: "#cf5161",
      matrix: [
        [1, 1, 0],
        [0, 1, 1],
        [0, 0, 0]
      ]
    },
    T: {
      color: "#c09bd8",
      matrix: [
        [0, 1, 0],
        [1, 1, 1],
        [0, 0, 0]
      ]
    }
  };

  const PIECE_KEYS = Object.keys(SHAPES);

  class RetlaTetrisPuzzle {
    constructor() {
      this.canvas = document.getElementById("tetris-canvas");
      this.nextCanvas = document.getElementById("tetris-next-canvas");
      this.holdCanvas = document.getElementById("tetris-hold-canvas");
      if (!this.canvas || !this.nextCanvas) return;

      this.ctx = this.canvas.getContext("2d");
      this.nextCtx = this.nextCanvas.getContext("2d");
      this.holdCtx = this.holdCanvas ? this.holdCanvas.getContext("2d") : null;

      this.overlay = document.getElementById("tetris-overlay");
      this.overlayTitle = document.getElementById("tetris-overlay-title");
      this.overlayDesc = document.getElementById("tetris-overlay-desc");
      this.startBtn = document.getElementById("tetris-start-btn");
      this.pauseBtn = document.getElementById("tetris-pause-btn");
      this.restartBtn = document.getElementById("tetris-restart-btn");
      this.linesEl = document.getElementById("tetris-lines");
      this.scoreEl = document.getElementById("tetris-score");
      this.lettersWrap = document.getElementById("tetris-letters");
      this.holdBox = document.getElementById("tetris-hold-box");

      this.board = this.createBoard();
      this.bag = [];
      this.current = null;
      this.next = null;
      this.holdKey = null;
      this.canHold = true;
      this.score = 0;
      this.lines = 0;
      this.virtueWon = false;

      this.running = false;
      this.paused = false;
      this.gameOver = false;
      this.dropInterval = 680;
      this.lastTime = 0;
      this.dropCounter = 0;

      this.bindEvents();
      this.renderEmptyBoard();
      this.drawHold();
    }

    createBoard() {
      return Array.from({ length: ROWS }, function () {
        return Array(COLS).fill(null);
      });
    }

    spawnPiece(key) {
      const shape = SHAPES[key];
      const matrix = shape.matrix.map(function (row) {
        return row.slice();
      });
      return {
        key: key,
        color: shape.color,
        matrix: matrix,
        x: Math.floor((COLS - matrix[0].length) / 2),
        y: 0
      };
    }

    drawFromBag() {
      if (this.bag.length === 0) {
        this.bag = PIECE_KEYS.slice();
        for (let i = this.bag.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const tmp = this.bag[i];
          this.bag[i] = this.bag[j];
          this.bag[j] = tmp;
        }
      }
      return this.spawnPiece(this.bag.pop());
    }

    start() {
      this.board = this.createBoard();
      this.bag = [];
      this.holdKey = null;
      this.canHold = true;
      this.score = 0;
      this.lines = 0;
      this.virtueWon = false;
      this.gameOver = false;
      this.paused = false;
      this.running = true;
      this.dropCounter = 0;
      this.lastTime = performance.now();

      this.current = this.drawFromBag();
      this.next = this.drawFromBag();

      if (this.overlay) this.overlay.hidden = true;
      if (this.pauseBtn) this.pauseBtn.textContent = "Duraklat";

      this.updateHUD();
      this.drawNext();
      this.drawHold();
      this.loop(this.lastTime);
    }

    holdPiece() {
      if (!this.running || this.paused || this.gameOver || !this.canHold || !this.current) return;

      const outgoingKey = this.current.key;
      if (this.holdKey === null) {
        this.holdKey = outgoingKey;
        this.current = this.next;
        this.next = this.drawFromBag();
        this.drawNext();
      } else {
        const incomingKey = this.holdKey;
        this.holdKey = outgoingKey;
        this.current = this.spawnPiece(incomingKey);
      }

      this.canHold = false;
      this.dropCounter = 0;
      this.drawHold();
      this.draw();
    }

    togglePause() {
      if (!this.running || this.gameOver) return;
      this.paused = !this.paused;
      if (this.pauseBtn) {
        this.pauseBtn.textContent = this.paused ? "Devam Et" : "Duraklat";
      }
      if (this.paused) {
        this.showOverlay("Duraklatıldı", "Kısa bir mola... Hazır olduğunda devam edebilirsin.", "Devam Et");
      } else {
        if (this.overlay) this.overlay.hidden = true;
        this.lastTime = performance.now();
        this.loop(this.lastTime);
      }
    }

    showOverlay(title, desc, btnLabel) {
      if (!this.overlay) return;
      if (this.overlayTitle) this.overlayTitle.textContent = title;
      if (this.overlayDesc) this.overlayDesc.textContent = desc;
      if (this.startBtn) this.startBtn.textContent = btnLabel;
      this.overlay.hidden = false;
    }

    collides(piece, dx, dy, testMatrix) {
      const m = testMatrix || piece.matrix;
      for (let r = 0; r < m.length; r++) {
        for (let c = 0; c < m[r].length; c++) {
          if (!m[r][c]) continue;
          const nx = piece.x + c + dx;
          const ny = piece.y + r + dy;
          if (nx < 0 || nx >= COLS || ny >= ROWS) return true;
          if (ny >= 0 && this.board[ny][nx]) return true;
        }
      }
      return false;
    }

    rotateMatrix(m) {
      const N = m.length;
      return m.map(function (row, i) {
        return row.map(function (_, j) {
          return m[N - 1 - j][i];
        });
      });
    }

    rotate() {
      if (!this.running || this.paused || this.gameOver) return;
      const rotated = this.rotateMatrix(this.current.matrix);
      const kicks = [0, -1, 1, -2, 2];
      for (let i = 0; i < kicks.length; i++) {
        if (!this.collides(this.current, kicks[i], 0, rotated)) {
          this.current.x += kicks[i];
          this.current.matrix = rotated;
          this.draw();
          return;
        }
      }
    }

    move(dx) {
      if (!this.running || this.paused || this.gameOver) return;
      if (!this.collides(this.current, dx, 0)) {
        this.current.x += dx;
        this.draw();
      }
    }

    softDrop() {
      if (!this.running || this.paused || this.gameOver) return;
      if (!this.collides(this.current, 0, 1)) {
        this.current.y += 1;
        this.score += 1;
        this.updateHUD();
        this.draw();
      } else {
        this.lockPiece();
      }
      this.dropCounter = 0;
    }

    hardDrop() {
      if (!this.running || this.paused || this.gameOver) return;
      while (!this.collides(this.current, 0, 1)) {
        this.current.y += 1;
        this.score += 2;
      }
      this.lockPiece();
      this.dropCounter = 0;
    }

    lockPiece() {
      const p = this.current;
      for (let r = 0; r < p.matrix.length; r++) {
        for (let c = 0; c < p.matrix[r].length; c++) {
          if (!p.matrix[r][c]) continue;
          const by = p.y + r;
          const bx = p.x + c;
          if (by >= 0 && by < ROWS && bx >= 0 && bx < COLS) {
            this.board[by][bx] = p.color;
          }
        }
      }

      this.clearLines();
      this.canHold = true;
      this.current = this.next;
      this.next = this.drawFromBag();
      this.drawNext();
      this.drawHold();

      if (this.collides(this.current, 0, 0)) {
        this.gameOver = true;
        this.running = false;
        this.showOverlay(
          "Oyun Bitti",
          "Toplam " + this.lines + " satır ve " + this.score + " puan! Tekrar denemek ister misin?",
          "Yeniden Başla"
        );
      }

      this.updateHUD();
      this.draw();
      if (window.Retla.leaderboard && typeof window.Retla.leaderboard.recordTetrisScore === "function") {
        window.Retla.leaderboard.recordTetrisScore(this.score);
      }
    }

    clearLines() {
      let cleared = 0;
      for (let r = ROWS - 1; r >= 0; r--) {
        if (this.board[r].every(Boolean)) {
          this.board.splice(r, 1);
          this.board.unshift(Array(COLS).fill(null));
          cleared++;
          r++;
        }
      }

      if (cleared > 0) {
        const points = [0, 100, 300, 500, 800];
        this.lines += cleared;
        this.score += points[Math.min(cleared, 4)];
        this.dropInterval = Math.max(240, 680 - this.lines * 32);

        if (this.lines >= TARGET_WORD.length && !this.virtueWon) {
          this.virtueWon = true;
          if (typeof window.Retla.unlockVirtue === "function") {
            window.Retla.unlockVirtue("tetris");
          }
        }
      }
    }

    updateHUD() {
      if (this.linesEl) {
        this.linesEl.textContent = this.lines + " / " + TARGET_WORD.length;
      }
      if (this.scoreEl) {
        this.scoreEl.textContent = String(this.score);
      }
      if (this.lettersWrap) {
        const spans = this.lettersWrap.querySelectorAll(".t-letter");
        spans.forEach((span, idx) => {
          if (idx < this.lines) {
            span.textContent = TARGET_WORD[idx];
            span.classList.add("is-revealed");
          } else {
            span.textContent = "?";
            span.classList.remove("is-revealed");
          }
        });
      }
    }

    drawCell(ctx, x, y, size, color, ghost) {
      const px = x * size + 2;
      const py = y * size + 2;
      const s = size - 4;

      if (ghost) {
        ctx.strokeStyle = color;
        ctx.globalAlpha = 0.34;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(px + 1, py + 1, s - 2, s - 2);
        ctx.globalAlpha = 1;
        return;
      }

      ctx.fillStyle = color;
      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(px, py, s, s, 6);
      } else {
        ctx.rect(px, py, s, s);
      }
      ctx.fill();

      ctx.fillStyle = "rgba(255, 255, 255, 0.24)";
      ctx.fillRect(px + 3, py + 3, s - 6, 4);
    }

    drawPreviewCanvas(ctx, canvas, pieceKey, dimmed) {
      if (!ctx || !canvas) return;
      ctx.fillStyle = "#0c0910";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (!pieceKey || !SHAPES[pieceKey]) return;

      const shape = SHAPES[pieceKey];
      const m = shape.matrix;
      // Compute tight bounds of active cells for crisp centering
      let minR = m.length, maxR = 0, minC = m[0].length, maxC = 0;
      for (let r = 0; r < m.length; r++) {
        for (let c = 0; c < m[r].length; c++) {
          if (m[r][c]) {
            if (r < minR) minR = r;
            if (r > maxR) maxR = r;
            if (c < minC) minC = c;
            if (c > maxC) maxC = c;
          }
        }
      }
      const bw = maxC - minC + 1;
      const bh = maxR - minR + 1;
      const size = 20;
      const offsetX = (canvas.width - bw * size) / 2;
      const offsetY = (canvas.height - bh * size) / 2;

      ctx.globalAlpha = dimmed ? 0.42 : 1;
      for (let r = minR; r <= maxR; r++) {
        for (let c = minC; c <= maxC; c++) {
          if (!m[r][c]) continue;
          ctx.fillStyle = shape.color;
          ctx.fillRect(offsetX + (c - minC) * size + 2, offsetY + (r - minR) * size + 2, size - 4, size - 4);
        }
      }
      ctx.globalAlpha = 1;
    }

    renderEmptyBoard() {
      const ctx = this.ctx;
      ctx.fillStyle = "#0c0910";
      ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

      ctx.strokeStyle = "rgba(227, 168, 154, 0.08)";
      ctx.lineWidth = 1;
      for (let x = 0; x <= COLS; x++) {
        ctx.beginPath();
        ctx.moveTo(x * CELL, 0);
        ctx.lineTo(x * CELL, ROWS * CELL);
        ctx.stroke();
      }
      for (let y = 0; y <= ROWS; y++) {
        ctx.beginPath();
        ctx.moveTo(0, y * CELL);
        ctx.lineTo(COLS * CELL, y * CELL);
        ctx.stroke();
      }
    }

    draw() {
      this.renderEmptyBoard();

      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          if (this.board[r][c]) {
            this.drawCell(this.ctx, c, r, CELL, this.board[r][c], false);
          }
        }
      }

      if (!this.current) return;

      let ghostY = this.current.y;
      while (!this.collides(this.current, 0, ghostY - this.current.y + 1)) {
        ghostY++;
      }
      const m = this.current.matrix;
      for (let r = 0; r < m.length; r++) {
        for (let c = 0; c < m[r].length; c++) {
          if (!m[r][c]) continue;
          this.drawCell(this.ctx, this.current.x + c, ghostY + r, CELL, this.current.color, true);
        }
      }

      for (let r = 0; r < m.length; r++) {
        for (let c = 0; c < m[r].length; c++) {
          if (!m[r][c]) continue;
          this.drawCell(this.ctx, this.current.x + c, this.current.y + r, CELL, this.current.color, false);
        }
      }
    }

    drawNext() {
      this.drawPreviewCanvas(this.nextCtx, this.nextCanvas, this.next ? this.next.key : null, false);
    }

    drawHold() {
      this.drawPreviewCanvas(this.holdCtx, this.holdCanvas, this.holdKey, !this.canHold);
      if (this.holdBox) {
        this.holdBox.classList.toggle("is-locked", !this.canHold && this.holdKey !== null);
      }
    }

    loop(now) {
      if (!this.running || this.paused || this.gameOver) return;
      const delta = now - this.lastTime;
      this.lastTime = now;
      this.dropCounter += delta;

      if (this.dropCounter >= this.dropInterval) {
        this.softDrop();
      }
      this.draw();
      requestAnimationFrame((t) => this.loop(t));
    }

    bindEvents() {
      if (this.startBtn) {
        this.startBtn.addEventListener("click", () => {
          if (this.paused && this.running) {
            this.togglePause();
          } else {
            this.start();
          }
        });
      }

      if (this.pauseBtn) {
        this.pauseBtn.addEventListener("click", () => this.togglePause());
      }

      if (this.restartBtn) {
        this.restartBtn.addEventListener("click", () => this.start());
      }

      document.querySelectorAll("[data-tact]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (!this.running) this.start();
          const act = btn.getAttribute("data-tact");
          if (act === "left") this.move(-1);
          if (act === "right") this.move(1);
          if (act === "rotate") this.rotate();
          if (act === "down") this.softDrop();
          if (act === "drop") this.hardDrop();
          if (act === "hold") this.holdPiece();
        });
      });

      window.addEventListener("keydown", (e) => {
        const tag = (e.target && e.target.tagName || "").toUpperCase();
        if (tag === "INPUT" || tag === "TEXTAREA") return;
        if (window.Retla.activeTetrisTab && window.Retla.activeTetrisTab !== "classic") return;
        if (!this.running || this.gameOver) return;

        if (e.key === "p" || e.key === "P") {
          e.preventDefault();
          this.togglePause();
          return;
        }

        if (this.paused) return;

        if (e.key === "c" || e.key === "C") {
          e.preventDefault();
          this.holdPiece();
          return;
        }

        if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", " "].includes(e.key)) {
          e.preventDefault();
        }
        if (e.key === "ArrowLeft") this.move(-1);
        else if (e.key === "ArrowRight") this.move(1);
        else if (e.key === "ArrowUp") this.rotate();
        else if (e.key === "ArrowDown") this.softDrop();
        else if (e.key === " ") this.hardDrop();
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    window.Retla.tetris = new RetlaTetrisPuzzle();
  });
})();
