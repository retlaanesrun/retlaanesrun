/* =====================================================================
   retlaanesrun.com — Zihin Atölyesi (Ciphers & Tasavvuf × BDT Self-Discovery)
   Every solved puzzle opens a pair of deep reflective questions blending
   Cognitive Behavioral Therapy (BDT) & Tasavvuf for self-discovery.
===================================================================== */

(function () {
  window.Retla = window.Retla || {};

  const STORAGE_KEY = "retlaanesrun_unlocked_reflections_v2";
  const TR_ALPHA = "ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ";

  function reverseString(str) {
    return Array.from(str).reverse().join("");
  }

  function normalizeAnswer(str) {
    return (str || "")
      .trim()
      .toLocaleLowerCase("tr-TR")
      .replace(/[.,!?;:'"“”]/g, "")
      .replace(/\s+/g, " ");
  }

  function caesarShift(text, shift) {
    const len = TR_ALPHA.length;
    const normShift = ((shift % len) + len) % len;
    return Array.from(text)
      .map(function (ch) {
        const idx = TR_ALPHA.indexOf(ch);
        if (idx === -1) return ch;
        return TR_ALPHA[(idx + normShift) % len];
      })
      .join("");
  }

  let unlocked = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (Array.isArray(saved)) unlocked = new Set(saved);
  } catch (e) {
    unlocked = new Set();
  }

  function saveUnlocked() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(unlocked)));
    } catch (e) {
      // ignore
    }
  }

  function renderVirtueCard(container, key) {
    const item = window.Retla.DATA.virtues[key];
    if (!container || !item) return;
    container.hidden = false;
    container.innerHTML =
      '<span class="mono-xs">✦ ' + item.seal + " AÇILDI</span>" +
      "<h4>" + item.title + "</h4>" +
      '<div class="reflection-pair">' +
        '<div class="reflection-q">' +
          '<span class="rq-tag rq-cbt">' + item.cbtLabel + "</span>" +
          "<p>" + item.cbtQuestion + "</p>" +
        "</div>" +
        '<div class="reflection-q">' +
          '<span class="rq-tag rq-sufi">' + item.sufiLabel + "</span>" +
          "<p>" + item.sufiQuestion + "</p>" +
        "</div>" +
      "</div>";
  }

  function updateCodexUI() {
    const countEl = document.getElementById("codex-count");
    if (countEl) countEl.textContent = String(unlocked.size);

    ["mirror", "morse", "caesar", "sudoku"].forEach(function (key) {
      const tab = document.querySelector('.puzzle-tab[data-puzzle="' + key + '"]');
      const status = document.querySelector('[data-status="' + key + '"]');
      if (unlocked.has(key)) {
        if (tab) tab.classList.add("is-solved");
        if (status) status.textContent = "✦ Açıldı";
        const revealEl = document.getElementById("reveal-" + key);
        if (revealEl && revealEl.hidden) renderVirtueCard(revealEl, key);
      }
    });

    if (unlocked.has("tetris")) {
      const tRev = document.getElementById("reveal-tetris");
      if (tRev && tRev.hidden) renderVirtueCard(tRev, "tetris");
    }

    const listEl = document.getElementById("codex-list");
    const finaleEl = document.getElementById("codex-finale");
    if (listEl) {
      const keys = ["mirror", "morse", "caesar", "sudoku", "tetris"];
      listEl.innerHTML = keys
        .map(function (k) {
          const item = window.Retla.DATA.virtues[k];
          const isOpen = unlocked.has(k);
          return (
            '<div class="codex-item ' + (isOpen ? "is-unlocked" : "") + '">' +
              "<div>" +
                "<strong>" + (isOpen ? "✦ " + item.title : "🔒 " + item.seal) + "</strong>" +
                "<span>" + (isOpen ? item.cbtQuestion : "Bu içsel keşif sorusunu açmak için ilgili bulmacayı çöz.") + "</span>" +
              "</div>" +
              '<span class="mono-xs">' + (isOpen ? "AÇIK" : "KİLİTLİ") + "</span>" +
            "</div>"
          );
        })
        .join("");
    }

    if (finaleEl) {
      if (unlocked.size >= 5) {
        finaleEl.hidden = false;
        finaleEl.innerHTML =
          '<span class="mono-xs">✦ BEŞ KAPI DA AÇILDI ✦</span>' +
          '<p style="margin:8px 0 0;"><strong>Kendine doğru çıktığın bu kısa yolculuk için teşekkürler.</strong> ' +
          "Bazı soruların cevabı hemen gelmez; ama o soruyu kalbinde taşımak bile insanı dönüştürür. — <em>Nursena Alter</em></p>";
      } else {
        finaleEl.hidden = true;
      }
    }
  }

  function unlockVirtue(key) {
    unlocked.add(key);
    saveUnlocked();
    renderVirtueCard(document.getElementById("reveal-" + key), key);
    updateCodexUI();
    if (window.Retla.leaderboard && typeof window.Retla.leaderboard.recordPuzzle === "function") {
      window.Retla.leaderboard.recordPuzzle(key);
    }
  }

  window.Retla.unlockVirtue = unlockVirtue;
  window.Retla.reverseString = reverseString;
  window.Retla.updateCodexUI = updateCodexUI;

  document.addEventListener("DOMContentLoaded", function () {
    const tabs = document.querySelectorAll(".puzzle-tab");
    const panels = document.querySelectorAll(".puzzle-panel");

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        const target = tab.getAttribute("data-puzzle");
        tabs.forEach(function (t) {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        panels.forEach(function (p) {
          const show = p.id === "panel-" + target;
          p.hidden = !show;
          p.classList.toggle("is-active", show);
        });
      });
    });

    // ---------------------------------------------------------------
    // PUZZLE 1: MIRROR CIPHER (Tersten Yazı) -> Answer: İNSAN / BEN / KENDİM
    // ---------------------------------------------------------------
    const mirrorNormalRiddle = "“Maskeni çıkardığında aynada kalan, evrenin en mucizevi bulmacası kimdir?”";
    const mirrorReversedRiddle = reverseString(mirrorNormalRiddle);
    const mirrorTextEl = document.getElementById("mirror-puzzle-text");
    const mirrorPeekBtn = document.getElementById("mirror-peek-btn");
    const mirrorForm = document.getElementById("form-mirror");
    const mirrorInput = document.getElementById("input-mirror");
    const mirrorFeedback = document.getElementById("feedback-mirror");

    if (mirrorTextEl) mirrorTextEl.textContent = mirrorReversedRiddle;

    let peekTimer = null;
    if (mirrorPeekBtn && mirrorTextEl) {
      mirrorPeekBtn.addEventListener("click", function () {
        clearTimeout(peekTimer);
        mirrorTextEl.textContent = mirrorNormalRiddle;
        mirrorPeekBtn.textContent = "Aynada okunuyor... (3 sn)";
        peekTimer = setTimeout(function () {
          mirrorTextEl.textContent = mirrorReversedRiddle;
          mirrorPeekBtn.textContent = "Ayna İpucunu Aç (Kısa Süreliğine Çevir)";
        }, 3200);
      });
    }

    if (mirrorForm) {
      mirrorForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const ans = normalizeAnswer(mirrorInput.value);
        const accepted = ["insan", "ben", "kendim", "özüm", "ozum", "öz", "oz", "human"];
        if (accepted.includes(ans)) {
          mirrorFeedback.className = "puzzle-feedback is-success";
          mirrorFeedback.textContent = "✦ Kapı açıldı! Şimdi bu iki soruyu kendine sakince sorabilirsin:";
          unlockVirtue("mirror");
        } else {
          mirrorFeedback.className = "puzzle-feedback is-error";
          mirrorFeedback.textContent = "Yaklaştın — ipucu: evrenin en karmaşık ve mucizevi bulmacası (İnsan / Ben / Kendim).";
        }
      });
    }

    // ---------------------------------------------------------------
    // PUZZLE 2: MORSE STARS -> SABIR (... / .- / -... / .. / .-.)
    // ---------------------------------------------------------------
    const morseStar = document.getElementById("morse-star");
    const morseLabel = document.getElementById("morse-live-label");
    const morsePlayBtn = document.getElementById("morse-play-btn");
    const morseSoundCheck = document.getElementById("morse-sound-check");
    const morseChartToggle = document.getElementById("morse-chart-toggle");
    const morseRef = document.getElementById("morse-reference");
    const morseForm = document.getElementById("form-morse");
    const morseInput = document.getElementById("input-morse");
    const morseFeedback = document.getElementById("feedback-morse");

    let morsePlaying = false;
    let audioCtx = null;

    function beep(durationMs) {
      if (!morseSoundCheck || !morseSoundCheck.checked) return;
      try {
        if (!audioCtx) {
          const AudioC = window.AudioContext || window.webkitAudioContext;
          audioCtx = new AudioC();
        }
        if (audioCtx.state === "suspended") audioCtx.resume();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.value = 587.33;
        gain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.09, audioCtx.currentTime + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + durationMs / 1000);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + durationMs / 1000 + 0.02);
      } catch (e) {
        // Audio optional
      }
    }

    function wait(ms) {
      return new Promise(function (resolve) { setTimeout(resolve, ms); });
    }

    async function playMorseSequence() {
      if (morsePlaying) return;
      morsePlaying = true;
      if (morsePlayBtn) morsePlayBtn.disabled = true;

      const letters = [
        { idx: 1, code: "..." },
        { idx: 2, code: ".-" },
        { idx: 3, code: "-..." },
        { idx: 4, code: ".." },
        { idx: 5, code: ".-." }
      ];
      const dot = 150;

      for (let i = 0; i < letters.length; i++) {
        const item = letters[i];
        if (morseLabel) morseLabel.textContent = "Harf " + item.idx + "/5 iletiliyor...";
        for (let j = 0; j < item.code.length; j++) {
          const sym = item.code[j];
          const dur = sym === "." ? dot : dot * 3;
          if (morseStar) morseStar.classList.add("is-lit");
          beep(dur);
          await wait(dur);
          if (morseStar) morseStar.classList.remove("is-lit");
          await wait(dot);
        }
        await wait(dot * 3);
      }

      if (morseLabel) morseLabel.textContent = "Sinyal tamamlandı · Tekrar dinleyebilirsin";
      if (morsePlayBtn) morsePlayBtn.disabled = false;
      morsePlaying = false;
    }

    if (morsePlayBtn) morsePlayBtn.addEventListener("click", playMorseSequence);
    if (morseChartToggle && morseRef) {
      morseChartToggle.addEventListener("click", function () {
        morseRef.hidden = !morseRef.hidden;
      });
    }

    if (morseForm) {
      morseForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const ans = normalizeAnswer(morseInput.value);
        if (ans === "sabır" || ans === "sabir" || ans === "patience") {
          morseFeedback.className = "puzzle-feedback is-success";
          morseFeedback.textContent = "✦ Sinyal çözüldü (SABIR)! İşte durup düşünmen için iki soru:";
          unlockVirtue("morse");
        } else {
          morseFeedback.className = "puzzle-feedback is-error";
          morseFeedback.textContent = "Sinyal tam tutmadı. Mors Tablosu’nu açıp 5 harfi eşleştirebilirsin!";
        }
      });
    }

    // ---------------------------------------------------------------
    // PUZZLE 3: CAESAR CIPHER (+7) -> "DÜŞÜNCE KALBİN AYNASIDIR"
    // ---------------------------------------------------------------
    const caesarPlain = "DÜŞÜNCE KALBİN AYNASIDIR";
    const SECRET_SHIFT = 7;
    const caesarCiphertext = caesarShift(caesarPlain, SECRET_SHIFT);

    const caesarEncodedEl = document.getElementById("caesar-encoded");
    const caesarPreviewEl = document.getElementById("caesar-preview");
    const caesarSlider = document.getElementById("caesar-slider");
    const caesarShiftVal = document.getElementById("caesar-shift-val");
    const caesarForm = document.getElementById("form-caesar");
    const caesarInput = document.getElementById("input-caesar");
    const caesarFeedback = document.getElementById("feedback-caesar");

    function updateCaesarPreview() {
      if (!caesarSlider) return;
      const val = Number(caesarSlider.value);
      if (caesarShiftVal) caesarShiftVal.textContent = String(val);
      if (caesarPreviewEl) {
        caesarPreviewEl.textContent = caesarShift(caesarCiphertext, -val);
      }
    }

    if (caesarEncodedEl) caesarEncodedEl.textContent = caesarCiphertext;
    if (caesarSlider) {
      caesarSlider.addEventListener("input", updateCaesarPreview);
      updateCaesarPreview();
    }

    if (caesarForm) {
      caesarForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const ans = normalizeAnswer(caesarInput.value);
        if (ans === "düşünce" || ans === "dusunce" || ans === "düşünce kalbin aynasıdır") {
          caesarFeedback.className = "puzzle-feedback is-success";
          caesarFeedback.textContent = "✦ Şifre çözüldü! “DÜŞÜNCE KALBİN AYNASIDIR.”";
          unlockVirtue("caesar");
        } else {
          caesarFeedback.className = "puzzle-feedback is-error";
          caesarFeedback.textContent = "Kaydırma çubuğunu hareket ettirip cümleyi oku; ilk kelime cevap!";
        }
      });
    }

    // ---------------------------------------------------------------
    // PUZZLE 4: 4x4 ELEMENTAL SUDOKU
    // ---------------------------------------------------------------
    const SYMBOLS = [
      { id: 0, char: "", cls: "" },
      { id: 1, char: "☀", cls: "sym-sun", name: "Güneş" },
      { id: 2, char: "☾", cls: "sym-moon", name: "Ay" },
      { id: 3, char: "✿", cls: "sym-flower", name: "Çiçek" },
      { id: 4, char: "≈", cls: "sym-wave", name: "Dalga" }
    ];

    const INITIAL_SUDOKU = [
      1, 0, 3, 0,
      0, 4, 0, 2,
      2, 0, 4, 0,
      0, 3, 0, 1
    ];

    let board = INITIAL_SUDOKU.slice();
    const sudokuGrid = document.getElementById("sudoku-grid");
    const sudokuCheckBtn = document.getElementById("sudoku-check-btn");
    const sudokuResetBtn = document.getElementById("sudoku-reset-btn");
    const sudokuFeedback = document.getElementById("feedback-sudoku");

    function renderSudoku() {
      if (!sudokuGrid) return;
      sudokuGrid.innerHTML = "";
      board.forEach(function (val, idx) {
        const fixed = INITIAL_SUDOKU[idx] !== 0;
        const sym = SYMBOLS[val];
        const cell = document.createElement("button");
        cell.type = "button";
        cell.className = "sudoku-cell " + (fixed ? "is-fixed " : "") + sym.cls;
        cell.textContent = sym.char;
        cell.setAttribute("aria-label", "Kare " + (idx + 1) + ": " + (sym.name || "Boş"));
        if (!fixed) {
          cell.addEventListener("click", function () {
            board[idx] = (board[idx] + 1) % 5;
            if (board[idx] === 0) board[idx] = 1;
            renderSudoku();
          });
        }
        sudokuGrid.appendChild(cell);
      });
    }

    function isSudokuValid() {
      if (board.includes(0)) return { ok: false, reason: "Önce tüm boş kareleri doldurmalısın." };
      const hasAllFour = function (arr) {
        const set = new Set(arr);
        return set.size === 4 && !set.has(0);
      };
      for (let i = 0; i < 4; i++) {
        const row = [board[i * 4], board[i * 4 + 1], board[i * 4 + 2], board[i * 4 + 3]];
        const col = [board[i], board[i + 4], board[i + 8], board[i + 12]];
        if (!hasAllFour(row)) return { ok: false, reason: (i + 1) + ". satırda aynı sembol birden fazla kez var." };
        if (!hasAllFour(col)) return { ok: false, reason: (i + 1) + ". sütunda aynı sembol birden fazla kez var." };
      }
      const boxes = [
        [0, 1, 4, 5], [2, 3, 6, 7],
        [8, 9, 12, 13], [10, 11, 14, 15]
      ];
      for (let b = 0; b < boxes.length; b++) {
        const vals = boxes[b].map(function (i) { return board[i]; });
        if (!hasAllFour(vals)) return { ok: false, reason: "2×2 blokların birinde sembol tekrarı var." };
      }
      return { ok: true };
    }

    if (sudokuGrid) renderSudoku();

    if (sudokuCheckBtn) {
      sudokuCheckBtn.addEventListener("click", function () {
        const res = isSudokuValid();
        if (res.ok) {
          sudokuFeedback.className = "puzzle-feedback is-success";
          sudokuFeedback.textContent = "✦ Denge kuruldu! İşte içsel bütünlük üzerine iki soru:";
          unlockVirtue("sudoku");
        } else {
          sudokuFeedback.className = "puzzle-feedback is-error";
          sudokuFeedback.textContent = res.reason;
        }
      });
    }

    if (sudokuResetBtn) {
      sudokuResetBtn.addEventListener("click", function () {
        board = INITIAL_SUDOKU.slice();
        renderSudoku();
        if (sudokuFeedback) sudokuFeedback.textContent = "";
      });
    }

    updateCodexUI();
  });
})();
