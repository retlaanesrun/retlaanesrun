/* =====================================================================
   retlaanesrun.com — Zihin Atölyesi (120+ Dynamic Puzzles Engine)
   30 Mirror · 30 Morse · 30 Caesar · 30 4x4 Sudoku
   Randomly serves fresh puzzles on every visit + "Yeni Bulmaca ↻" button.
   Clean Codex completion state with ZERO unattributed quotes.
===================================================================== */

(function () {
  window.Retla = window.Retla || {};

  const STORAGE_KEY = "retlaanesrun_unlocked_reflections_v2";
  const SEEN_KEY = "retlaanesrun_seen_puzzles_v1";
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

  function foldTr(str) {
    return normalizeAnswer(str)
      .replace(/ç/g, "c")
      .replace(/ğ/g, "g")
      .replace(/ı/g, "i")
      .replace(/ö/g, "o")
      .replace(/ş/g, "s")
      .replace(/ü/g, "u");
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

  function wordToMorseArray(word) {
    const map = window.Retla.DATA.morseMap;
    return Array.from(word.toUpperCase()).map(function (ch, idx) {
      return { idx: idx + 1, letter: ch, code: map[ch] || "" };
    }).filter(function (x) { return x.code; });
  }

  // Persistent unlocked categories (for 5/5 Codex progress)
  let unlocked = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (Array.isArray(saved)) unlocked = new Set(saved);
  } catch (e) {
    unlocked = new Set();
  }

  // Persistent recently-seen puzzle indices per category so visits stay fresh
  let seenMap = { mirror: [], morse: [], caesar: [], sudoku: [] };
  try {
    const s = JSON.parse(localStorage.getItem(SEEN_KEY) || "null");
    if (s && typeof s === "object") seenMap = Object.assign(seenMap, s);
  } catch (e) {
    // ignore
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(unlocked)));
      localStorage.setItem(SEEN_KEY, JSON.stringify(seenMap));
    } catch (e) {
      // ignore
    }
  }

  function pickFreshIndex(category, total, currentIdx) {
    const history = Array.isArray(seenMap[category]) ? seenMap[category] : [];
    let pool = [];
    for (let i = 0; i < total; i++) {
      if (i !== currentIdx && !history.includes(i)) pool.push(i);
    }
    if (pool.length === 0) {
      seenMap[category] = [];
      for (let i = 0; i < total; i++) {
        if (i !== currentIdx) pool.push(i);
      }
    }
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    seenMap[category].push(chosen);
    if (seenMap[category].length >= total) seenMap[category] = [chosen];
    saveState();
    return chosen;
  }

  function pickReflection(seedIndex) {
    const list = (window.Retla.PUZZLE_BANK && window.Retla.PUZZLE_BANK.reflections) || [];
    if (list.length === 0) return null;
    const idx = typeof seedIndex === "number"
      ? Math.abs(seedIndex) % list.length
      : Math.floor(Math.random() * list.length);
    return list[idx];
  }

  function renderReflectionCard(container, categoryKey, seedIndex) {
    if (!container) return;
    const base = window.Retla.DATA.virtues[categoryKey];
    const refl = pickReflection(seedIndex);
    const title = (refl && refl.title) || (base && base.title) || "İçsel Keşif";
    const cbtQ = (refl && refl.cbtQuestion) || (base && base.cbtQuestion) || "";
    const sufiQ = (refl && refl.sufiQuestion) || (base && base.sufiQuestion) || "";
    const seal = (base && base.seal) || "İçsel Keşif";

    container.hidden = false;
    container.innerHTML =
      '<span class="mono-xs">✦ ' + seal + " AÇILDI</span>" +
      "<h4>" + title + "</h4>" +
      '<div class="reflection-pair">' +
        '<div class="reflection-q">' +
          '<span class="rq-tag rq-cbt">BDT · Zihin Aynası</span>' +
          "<p>" + cbtQ + "</p>" +
        "</div>" +
        '<div class="reflection-q">' +
          '<span class="rq-tag rq-sufi">Tasavvuf · Gönül Aynası</span>' +
          "<p>" + sufiQ + "</p>" +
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
      }
    });

    if (unlocked.has("tetris")) {
      const tRev = document.getElementById("reveal-tetris");
      if (tRev && tRev.hidden) renderReflectionCard(tRev, "tetris", 4);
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
                "<span>" + (isOpen ? item.cbtQuestion : "Bu keşif kapısını açmak için ilgili kategoriden bir bulmaca çöz.") + "</span>" +
              "</div>" +
              '<span class="mono-xs">' + (isOpen ? "AÇIK" : "KİLİTLİ") + "</span>" +
            "</div>"
          );
        })
        .join("");
    }

    // Clean completion state with ZERO unattributed quote
    if (finaleEl) {
      if (unlocked.size >= 5) {
        finaleEl.hidden = false;
        finaleEl.innerHTML =
          '<span class="mono-xs">✦ 5 / 5 KEŞİF TAMAMLANDI ✦</span>' +
          '<p style="margin:6px 0 0;">Tüm bulmaca kategorilerinden en az birer kapıyı açtın. Dilersen her kategorideki diğer bulmacaları da çözmeye devam edebilirsin.</p>';
      } else {
        finaleEl.hidden = true;
      }
    }
  }

  function unlockVirtue(key, seedIndex) {
    unlocked.add(key);
    saveState();
    renderReflectionCard(document.getElementById("reveal-" + key), key, seedIndex);
    updateCodexUI();
    if (window.Retla.leaderboard && typeof window.Retla.leaderboard.recordPuzzle === "function") {
      window.Retla.leaderboard.recordPuzzle(key);
    }
  }

  window.Retla.unlockVirtue = unlockVirtue;
  window.Retla.reverseString = reverseString;
  window.Retla.updateCodexUI = updateCodexUI;

  document.addEventListener("DOMContentLoaded", function () {
    const BANK = window.Retla.PUZZLE_BANK;
    if (!BANK) return;

    // Tab switching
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
    // 1) AYNA YAZISI (30 PUZZLES)
    // ---------------------------------------------------------------
    const mirrorTextEl = document.getElementById("mirror-puzzle-text");
    const mirrorNumEl = document.getElementById("mirror-num");
    const mirrorPeekBtn = document.getElementById("mirror-peek-btn");
    const mirrorNewBtn = document.getElementById("mirror-new-btn");
    const mirrorForm = document.getElementById("form-mirror");
    const mirrorInput = document.getElementById("input-mirror");
    const mirrorFeedback = document.getElementById("feedback-mirror");
    const mirrorReveal = document.getElementById("reveal-mirror");

    let mirrorIdx = -1;
    let currentMirror = null;
    let currentMirrorReversed = "";
    let peekTimer = null;

    function loadMirrorPuzzle() {
      clearTimeout(peekTimer);
      mirrorIdx = pickFreshIndex("mirror", BANK.mirror.length, mirrorIdx);
      currentMirror = BANK.mirror[mirrorIdx];
      currentMirrorReversed = reverseString(currentMirror.riddle);

      if (mirrorTextEl) mirrorTextEl.textContent = currentMirrorReversed;
      if (mirrorNumEl) mirrorNumEl.textContent = "Bulmaca #" + (mirrorIdx + 1) + " / " + BANK.mirror.length;
      if (mirrorPeekBtn) mirrorPeekBtn.textContent = "Ayna İpucunu Aç (Kısa Süreliğine Çevir)";
      if (mirrorInput) mirrorInput.value = "";
      if (mirrorFeedback) { mirrorFeedback.textContent = ""; mirrorFeedback.className = "puzzle-feedback"; }
      if (mirrorReveal) mirrorReveal.hidden = true;
    }

    if (mirrorPeekBtn && mirrorTextEl) {
      mirrorPeekBtn.addEventListener("click", function () {
        if (!currentMirror) return;
        clearTimeout(peekTimer);
        mirrorTextEl.textContent = currentMirror.riddle;
        mirrorPeekBtn.textContent = "Aynada okunuyor... (3 sn)";
        peekTimer = setTimeout(function () {
          mirrorTextEl.textContent = currentMirrorReversed;
          mirrorPeekBtn.textContent = "Ayna İpucunu Aç (Kısa Süreliğine Çevir)";
        }, 3200);
      });
    }

    if (mirrorNewBtn) mirrorNewBtn.addEventListener("click", loadMirrorPuzzle);

    if (mirrorForm) {
      mirrorForm.addEventListener("submit", function (e) {
        e.preventDefault();
        if (!currentMirror) return;
        const ansFolded = foldTr(mirrorInput.value);
        const match = currentMirror.answers.some(function (a) {
          return foldTr(a) === ansFolded;
        });
        if (match) {
          mirrorFeedback.className = "puzzle-feedback is-success";
          mirrorFeedback.textContent = "✦ Doğru! Şimdi kendine sakince sorabileceğin iki soru açıldı:";
          unlockVirtue("mirror", mirrorIdx);
        } else {
          mirrorFeedback.className = "puzzle-feedback is-error";
          mirrorFeedback.textContent = "Henüz değil — ipucu: " + currentMirror.hint;
        }
      });
    }

    loadMirrorPuzzle();

    // ---------------------------------------------------------------
    // 2) MORS YILDIZLARI (30 PUZZLES)
    // ---------------------------------------------------------------
    const morseStar = document.getElementById("morse-star");
    const morseLabel = document.getElementById("morse-live-label");
    const morseCodeEl = document.getElementById("morse-code-text");
    const morseNumEl = document.getElementById("morse-num");
    const morsePlayBtn = document.getElementById("morse-play-btn");
    const morseNewBtn = document.getElementById("morse-new-btn");
    const morseSoundCheck = document.getElementById("morse-sound-check");
    const morseChartToggle = document.getElementById("morse-chart-toggle");
    const morseRef = document.getElementById("morse-reference");
    const morseForm = document.getElementById("form-morse");
    const morseInput = document.getElementById("input-morse");
    const morseFeedback = document.getElementById("feedback-morse");
    const morseReveal = document.getElementById("reveal-morse");

    // Populate complete A-Z Morse chart so all 30 words are cleanly decodable
    if (morseRef && window.Retla.DATA && window.Retla.DATA.morseMap) {
      const alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
      morseRef.innerHTML = alpha
        .map(function (ch) {
          return "<span><strong>" + ch + "</strong> " + window.Retla.DATA.morseMap[ch] + "</span>";
        })
        .join("");
    }

    let morseIdx = -1;
    let currentMorse = null;
    let currentMorseSeq = [];
    let morsePlaying = false;
    let morseRunId = 0;
    let audioCtx = null;

    function loadMorsePuzzle() {
      morseRunId++;
      morsePlaying = false;
      if (morsePlayBtn) morsePlayBtn.disabled = false;
      if (morseStar) morseStar.classList.remove("is-lit");

      morseIdx = pickFreshIndex("morse", BANK.morse.length, morseIdx);
      currentMorse = BANK.morse[morseIdx];
      currentMorseSeq = wordToMorseArray(currentMorse.word);

      if (morseCodeEl) {
        morseCodeEl.textContent = currentMorseSeq.map(function (x) { return x.code; }).join("  /  ");
      }
      if (morseNumEl) {
        morseNumEl.textContent = "Bulmaca #" + (morseIdx + 1) + " / " + BANK.morse.length + " (" + currentMorseSeq.length + " harf)";
      }
      if (morseLabel) morseLabel.textContent = "Hazır · Sinyali başlat";
      if (morseInput) {
        morseInput.value = "";
        morseInput.placeholder = currentMorseSeq.length + " harfli kelimeyi yaz...";
      }
      if (morseFeedback) { morseFeedback.textContent = ""; morseFeedback.className = "puzzle-feedback"; }
      if (morseReveal) morseReveal.hidden = true;
    }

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
        // optional audio
      }
    }

    function wait(ms) {
      return new Promise(function (resolve) { setTimeout(resolve, ms); });
    }

    async function playMorseSequence() {
      if (morsePlaying || !currentMorseSeq.length) return;
      const myRun = ++morseRunId;
      morsePlaying = true;
      if (morsePlayBtn) morsePlayBtn.disabled = true;

      const dot = 145;
      for (let i = 0; i < currentMorseSeq.length; i++) {
        if (myRun !== morseRunId) return;
        const item = currentMorseSeq[i];
        if (morseLabel) morseLabel.textContent = "Harf " + item.idx + "/" + currentMorseSeq.length + " iletiliyor...";
        for (let j = 0; j < item.code.length; j++) {
          if (myRun !== morseRunId) return;
          const dur = item.code[j] === "." ? dot : dot * 3;
          if (morseStar) morseStar.classList.add("is-lit");
          beep(dur);
          await wait(dur);
          if (morseStar) morseStar.classList.remove("is-lit");
          await wait(dot);
        }
        await wait(dot * 3);
      }

      if (myRun === morseRunId) {
        if (morseLabel) morseLabel.textContent = "Sinyal tamamlandı · Tekrar dinleyebilirsin";
        if (morsePlayBtn) morsePlayBtn.disabled = false;
        morsePlaying = false;
      }
    }

    if (morsePlayBtn) morsePlayBtn.addEventListener("click", playMorseSequence);
    if (morseNewBtn) morseNewBtn.addEventListener("click", loadMorsePuzzle);
    if (morseChartToggle && morseRef) {
      morseChartToggle.addEventListener("click", function () {
        morseRef.hidden = !morseRef.hidden;
      });
    }

    if (morseForm) {
      morseForm.addEventListener("submit", function (e) {
        e.preventDefault();
        if (!currentMorse) return;
        const ansFolded = foldTr(morseInput.value);
        const ok = currentMorse.answers.some(function (a) { return foldTr(a) === ansFolded; });
        if (ok) {
          morseFeedback.className = "puzzle-feedback is-success";
          morseFeedback.textContent = "✦ Sinyal çözüldü (" + currentMorse.word + ")!";
          unlockVirtue("morse", morseIdx + 3);
        } else {
          morseFeedback.className = "puzzle-feedback is-error";
          morseFeedback.textContent = "Sinyal tam tutmadı. Mors Tablosu’nu açıp " + currentMorseSeq.length + " harfi tek tek eşleştirebilirsin!";
        }
      });
    }

    loadMorsePuzzle();

    // ---------------------------------------------------------------
    // 3) SEZAR ÇARKI (30 PUZZLES × RANDOM SHIFT)
    // ---------------------------------------------------------------
    const caesarEncodedEl = document.getElementById("caesar-encoded");
    const caesarPreviewEl = document.getElementById("caesar-preview");
    const caesarSlider = document.getElementById("caesar-slider");
    const caesarShiftVal = document.getElementById("caesar-shift-val");
    const caesarNumEl = document.getElementById("caesar-num");
    const caesarNewBtn = document.getElementById("caesar-new-btn");
    const caesarForm = document.getElementById("form-caesar");
    const caesarInput = document.getElementById("input-caesar");
    const caesarFeedback = document.getElementById("feedback-caesar");
    const caesarReveal = document.getElementById("reveal-caesar");

    let caesarIdx = -1;
    let currentCaesar = null;
    let currentCiphertext = "";

    function updateCaesarPreview() {
      if (!caesarSlider) return;
      const val = Number(caesarSlider.value);
      if (caesarShiftVal) caesarShiftVal.textContent = String(val);
      if (caesarPreviewEl) {
        caesarPreviewEl.textContent = caesarShift(currentCiphertext, -val);
      }
    }

    function loadCaesarPuzzle() {
      caesarIdx = pickFreshIndex("caesar", BANK.caesar.length, caesarIdx);
      currentCaesar = BANK.caesar[caesarIdx];
      const randomShift = 3 + Math.floor(Math.random() * 22); // 3..24
      currentCiphertext = caesarShift(currentCaesar.plain, randomShift);

      if (caesarEncodedEl) caesarEncodedEl.textContent = currentCiphertext;
      if (caesarNumEl) caesarNumEl.textContent = "Bulmaca #" + (caesarIdx + 1) + " / " + BANK.caesar.length;
      if (caesarSlider) caesarSlider.value = "0";
      if (caesarInput) caesarInput.value = "";
      if (caesarFeedback) { caesarFeedback.textContent = ""; caesarFeedback.className = "puzzle-feedback"; }
      if (caesarReveal) caesarReveal.hidden = true;
      updateCaesarPreview();
    }

    if (caesarSlider) caesarSlider.addEventListener("input", updateCaesarPreview);
    if (caesarNewBtn) caesarNewBtn.addEventListener("click", loadCaesarPuzzle);

    if (caesarForm) {
      caesarForm.addEventListener("submit", function (e) {
        e.preventDefault();
        if (!currentCaesar) return;
        const ansFolded = foldTr(caesarInput.value);
        if (ansFolded === foldTr(currentCaesar.answer) || ansFolded === foldTr(currentCaesar.plain)) {
          caesarFeedback.className = "puzzle-feedback is-success";
          caesarFeedback.textContent = "✦ Şifre çözüldü! “" + currentCaesar.plain + "”";
          unlockVirtue("caesar", caesarIdx + 5);
        } else {
          caesarFeedback.className = "puzzle-feedback is-error";
          caesarFeedback.textContent = "Kaydırma çubuğunu hareket ettirip anlamlı cümleyi bul; ilk kelime cevap!";
        }
      });
    }

    loadCaesarPuzzle();

    // ---------------------------------------------------------------
    // 4) ELEMENT SUDOKUSU (30 VERIFIED 4x4 GRIDS)
    // ---------------------------------------------------------------
    const SYMBOLS = [
      { id: 0, char: "", cls: "" },
      { id: 1, char: "☀", cls: "sym-sun", name: "Güneş" },
      { id: 2, char: "☾", cls: "sym-moon", name: "Ay" },
      { id: 3, char: "✿", cls: "sym-flower", name: "Çiçek" },
      { id: 4, char: "≈", cls: "sym-wave", name: "Dalga" }
    ];

    const sudokuGrid = document.getElementById("sudoku-grid");
    const sudokuNumEl = document.getElementById("sudoku-num");
    const sudokuCheckBtn = document.getElementById("sudoku-check-btn");
    const sudokuResetBtn = document.getElementById("sudoku-reset-btn");
    const sudokuNewBtn = document.getElementById("sudoku-new-btn");
    const sudokuFeedback = document.getElementById("feedback-sudoku");
    const sudokuReveal = document.getElementById("reveal-sudoku");

    let sudokuIdx = -1;
    let initialSudoku = [];
    let board = [];

    function renderSudoku() {
      if (!sudokuGrid) return;
      sudokuGrid.innerHTML = "";
      board.forEach(function (val, idx) {
        const fixed = initialSudoku[idx] !== 0;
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

    function loadSudokuPuzzle() {
      sudokuIdx = pickFreshIndex("sudoku", BANK.sudoku.length, sudokuIdx);
      initialSudoku = BANK.sudoku[sudokuIdx].slice();
      board = initialSudoku.slice();
      if (sudokuNumEl) sudokuNumEl.textContent = "Bulmaca #" + (sudokuIdx + 1) + " / " + BANK.sudoku.length;
      if (sudokuFeedback) { sudokuFeedback.textContent = ""; sudokuFeedback.className = "puzzle-feedback"; }
      if (sudokuReveal) sudokuReveal.hidden = true;
      renderSudoku();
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

    if (sudokuCheckBtn) {
      sudokuCheckBtn.addEventListener("click", function () {
        const res = isSudokuValid();
        if (res.ok) {
          sudokuFeedback.className = "puzzle-feedback is-success";
          sudokuFeedback.textContent = "✦ Denge kuruldu! İşte kendine sorabileceğin iki soru:";
          unlockVirtue("sudoku", sudokuIdx + 7);
        } else {
          sudokuFeedback.className = "puzzle-feedback is-error";
          sudokuFeedback.textContent = res.reason;
        }
      });
    }

    if (sudokuResetBtn) {
      sudokuResetBtn.addEventListener("click", function () {
        board = initialSudoku.slice();
        renderSudoku();
        if (sudokuFeedback) sudokuFeedback.textContent = "";
      });
    }

    if (sudokuNewBtn) sudokuNewBtn.addEventListener("click", loadSudokuPuzzle);

    loadSudokuPuzzle();
    updateCodexUI();
  });
})();
