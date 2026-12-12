/* =====================================================================
   retlaanesrun.com — Gezginler (Takma İsim · Not · Resim · Başarılar)
   Exclusively visitor entries — zero pre-seeded placeholder users.
===================================================================== */

(function () {
  window.Retla = window.Retla || {};

  const PROFILE_KEY = "retlaanesrun_active_profile_v2";
  const BOARD_KEY = "retlaanesrun_leaderboard_v2";

  const PUZZLE_LABELS = {
    mirror: "Ayna",
    morse: "Mors",
    caesar: "Sezar",
    sudoku: "Sudoku",
    tetris: "Tetris"
  };

  function escapeHTML(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function computePoints(entry) {
    const pCount = Array.isArray(entry.puzzles) ? entry.puzzles.length : 0;
    let pts = pCount * 150;
    pts += Math.min(400, Math.floor((entry.tetrisBestScore || 0) / 5));
    pts += (entry.packingBest || 0) * 10;
    if (entry.packingSolved) pts += 250;
    if (entry.note && entry.note.trim()) pts += 40;
    if (entry.sheepImg) pts += 60;
    return pts;
  }

  function getRankTitle(points) {
    if (points >= 1100) return "Gözlemevi Bilgesi";
    if (points >= 700) return "Zihin Mimarı";
    if (points >= 350) return "Şifre Kaşifi";
    return "Meraklı Yolcu";
  }

  function loadBoard() {
    try {
      const saved = JSON.parse(localStorage.getItem(BOARD_KEY) || "null");
      if (Array.isArray(saved)) return saved;
    } catch (e) {
      // ignore
    }
    return [];
  }

  function loadActiveProfile() {
    try {
      const saved = JSON.parse(localStorage.getItem(PROFILE_KEY) || "null");
      if (saved && saved.nickname) return saved;
    } catch (e) {
      // ignore
    }
    return { nickname: "", avatar: "✦", note: "" };
  }

  let board = loadBoard();
  let active = loadActiveProfile();

  function saveAll(changedEntry) {
    try {
      localStorage.setItem(BOARD_KEY, JSON.stringify(board.slice(0, 60)));
      localStorage.setItem(PROFILE_KEY, JSON.stringify(active));
    } catch (e) {
      // ignore
    }
    if (changedEntry && window.Retla.cloud && window.Retla.cloud.isEnabled()) {
      window.Retla.cloud.upsertTraveler(changedEntry).catch(function () {});
    }
  }

  async function syncBoardFromCloud() {
    if (!window.Retla.cloud || !window.Retla.cloud.isEnabled()) return;
    try {
      const remote = await window.Retla.cloud.fetchTravelers();
      if (Array.isArray(remote)) {
        board = remote;
        try {
          localStorage.setItem(BOARD_KEY, JSON.stringify(board.slice(0, 60)));
        } catch (e) {
          // ignore
        }
        renderLeaderboard();
      }
    } catch (err) {
      // keep cached board
    }
  }

  function findOrCreateEntry(nickname) {
    const clean = (nickname || "").trim();
    if (!clean) return null;
    let entry = board.find(function (b) {
      return b.nickname.toLocaleLowerCase("tr-TR") === clean.toLocaleLowerCase("tr-TR");
    });
    if (!entry) {
      entry = {
        nickname: clean,
        avatar: active.avatar || "✦",
        note: active.note || "",
        puzzles: [],
        tetrisBestScore: 0,
        packingBest: 0,
        packingSolved: false,
        sheepImg: "",
        sheepNote: ""
      };
      board.push(entry);
    }
    return entry;
  }

  function syncFormsWithNickname() {
    if (!active.nickname) return;
    const letterAuthor = document.getElementById("letter-author");
    const sheepAuthor = document.getElementById("sheep-author");
    if (letterAuthor && !letterAuthor.value.trim()) letterAuthor.value = active.nickname;
    if (sheepAuthor && !sheepAuthor.value.trim()) sheepAuthor.value = active.nickname;
  }

  function renderProfileSummary() {
    const summaryEl = document.getElementById("traveler-summary");
    if (!summaryEl) return;

    if (!active.nickname) {
      summaryEl.innerHTML =
        '<p class="traveler-empty">Yukarıdan kendine bir takma isim belirlediğinde çözdüğün bulmacalar, bıraktığın not ve çizdiğin koyun resmi burada görünür.</p>';
      return;
    }

    const entry = findOrCreateEntry(active.nickname);
    const pts = computePoints(entry);
    const title = getRankTitle(pts);
    const badges = (entry.puzzles || [])
      .map(function (k) {
        return '<span class="lb-badge">✦ ' + (PUZZLE_LABELS[k] || k) + "</span>";
      })
      .join("");

    summaryEl.innerHTML =
      '<div class="traveler-card-live">' +
        '<div class="traveler-id">' +
          '<span class="traveler-avatar">' + escapeHTML(entry.avatar) + "</span>" +
          "<div>" +
            "<strong>" + escapeHTML(entry.nickname) + "</strong>" +
            '<span class="mono-xs">' + title + " · " + pts + " Puan</span>" +
          "</div>" +
        "</div>" +
        '<div class="traveler-stats">' +
          "<span>Bulmacalar: <strong>" + (entry.puzzles ? entry.puzzles.length : 0) + "/5</strong></span>" +
          "<span>Yapboz: <strong>" + (entry.packingBest || 0) + "/30</strong></span>" +
          "<span>Tetris Rekor: <strong>" + (entry.tetrisBestScore || 0) + "</strong></span>" +
        "</div>" +
        (badges ? '<div class="lb-badges">' + badges + "</div>" : "") +
        (entry.note ? '<p class="traveler-note">“' + escapeHTML(entry.note) + "”</p>" : "") +
      "</div>";
  }

  function renderLeaderboard() {
    const listEl = document.getElementById("leaderboard-list");
    if (!listEl) return;

    if (board.length === 0) {
      listEl.innerHTML =
        '<div class="empty-community-box glass-card">Henüz kayıtlı bir gezgin yok — takma ismini belirleyip ilk izi sen bırakabilirsin.</div>';
      renderProfileSummary();
      return;
    }

    const sorted = board.slice().sort(function (a, b) {
      return computePoints(b) - computePoints(a);
    });

    listEl.innerHTML = sorted
      .map(function (entry, idx) {
        const pts = computePoints(entry);
        const rank = idx + 1;
        const isMe = active.nickname &&
          entry.nickname.toLocaleLowerCase("tr-TR") === active.nickname.toLocaleLowerCase("tr-TR");
        const medal = rank === 1 ? "🥇" : rank === 2 ? "🥈" : rank === 3 ? "🥉" : "#" + rank;
        const badges = (entry.puzzles || [])
          .map(function (k) { return '<span class="lb-badge">' + (PUZZLE_LABELS[k] || k) + "</span>"; })
          .join("");

        return (
          '<article class="lb-row glass-card ' + (isMe ? "is-me" : "") + '">' +
            '<div class="lb-rank">' + medal + "</div>" +
            '<div class="lb-main">' +
              '<div class="lb-top">' +
                '<div class="lb-user">' +
                  '<span class="lb-avatar">' + escapeHTML(entry.avatar || "✦") + "</span>" +
                  "<div>" +
                    "<strong>" + escapeHTML(entry.nickname) + (isMe ? ' <em class="me-tag">(Sen)</em>' : "") + "</strong>" +
                    '<span class="mono-xs">' + getRankTitle(pts) + " · Yapboz: " + (entry.packingBest || 0) + "/30 · Tetris: " + (entry.tetrisBestScore || 0) + "</span>" +
                  "</div>" +
                "</div>" +
                '<div class="lb-score">' +
                  "<strong>" + pts + "</strong>" +
                  '<span class="mono-xs">PUAN</span>' +
                "</div>" +
              "</div>" +
              (badges ? '<div class="lb-badges">' + badges + "</div>" : "") +
              (entry.note ? '<p class="lb-note">“' + escapeHTML(entry.note) + "”</p>" : "") +
            "</div>" +
            (entry.sheepImg
              ? '<button type="button" class="lb-sheep-thumb" data-lb-img="' + idx + '" title="Çizdiği koyunu büyüt">' +
                  '<img src="' + entry.sheepImg + '" alt="' + escapeHTML(entry.nickname) + ' koyun çizimi" />' +
                "</button>"
              : '<div class="lb-sheep-empty" title="Henüz koyun çizmedi">🐑</div>') +
          "</article>"
        );
      })
      .join("");

    listEl.querySelectorAll(".lb-sheep-thumb").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const idx = Number(btn.getAttribute("data-lb-img"));
        const entry = sorted[idx];
        if (entry && entry.sheepImg && typeof window.Retla.openLightbox === "function") {
          window.Retla.openLightbox(entry.sheepImg, entry.nickname + " — " + (entry.sheepNote || "Koyun Çizimi"));
        }
      });
    });

    renderProfileSummary();
  }

  window.Retla.leaderboard = {
    getNickname: function () {
      return active.nickname || "";
    },
    recordPuzzle: function (puzzleKey) {
      if (!active.nickname) return;
      const entry = findOrCreateEntry(active.nickname);
      if (!entry.puzzles.includes(puzzleKey)) entry.puzzles.push(puzzleKey);
      saveAll(entry);
      renderLeaderboard();
    },
    recordTetrisScore: function (score) {
      if (!active.nickname) return;
      const entry = findOrCreateEntry(active.nickname);
      if (score > (entry.tetrisBestScore || 0)) {
        entry.tetrisBestScore = score;
        saveAll(entry);
        renderLeaderboard();
      }
    },
    recordPacking: function (placedCount, solved) {
      if (!active.nickname) return;
      const entry = findOrCreateEntry(active.nickname);
      if (placedCount > (entry.packingBest || 0)) entry.packingBest = placedCount;
      if (solved) entry.packingSolved = true;
      saveAll(entry);
      renderLeaderboard();
    },
    recordNote: function (author, noteText) {
      const nick = active.nickname || (author || "").trim();
      if (!nick) return;
      if (!active.nickname) active.nickname = nick;
      const entry = findOrCreateEntry(nick);
      entry.note = (noteText || "").trim().slice(0, 140);
      active.note = entry.note;
      saveAll(entry);
      renderLeaderboard();
    },
    recordSheep: function (author, noteText, dataUrl) {
      const nick = active.nickname || (author || "").trim();
      if (!nick) return;
      if (!active.nickname) active.nickname = nick;
      const entry = findOrCreateEntry(nick);
      entry.sheepImg = dataUrl;
      entry.sheepNote = (noteText || "").trim() || "Benim koyunum";
      saveAll(entry);
      renderLeaderboard();
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("traveler-form");
    const nickInput = document.getElementById("traveler-nick");
    const noteInput = document.getElementById("traveler-note-input");
    const avatarBtns = document.querySelectorAll(".avatar-pick");
    const savedMsg = document.getElementById("traveler-saved-msg");

    if (nickInput && active.nickname) nickInput.value = active.nickname;
    if (noteInput && active.note) noteInput.value = active.note;

    avatarBtns.forEach(function (btn) {
      const av = btn.getAttribute("data-avatar");
      if (av === active.avatar) btn.classList.add("is-active");
      btn.addEventListener("click", function () {
        active.avatar = av || "✦";
        avatarBtns.forEach(function (b) { b.classList.toggle("is-active", b === btn); });
      });
    });

    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        const nick = nickInput ? nickInput.value.trim() : "";
        if (!nick) return;

        active.nickname = nick;
        if (noteInput) active.note = noteInput.value.trim();

        const entry = findOrCreateEntry(nick);
        entry.avatar = active.avatar || "✦";
        if (active.note) entry.note = active.note;

        try {
          const solved = JSON.parse(localStorage.getItem("retlaanesrun_unlocked_reflections_v2") || "[]");
          if (Array.isArray(solved)) {
            solved.forEach(function (k) {
              if (!entry.puzzles.includes(k)) entry.puzzles.push(k);
            });
          }
        } catch (err) {
          // ignore
        }

        saveAll(entry);
        syncFormsWithNickname();
        renderLeaderboard();

        if (savedMsg) {
          savedMsg.textContent = "✦ Hoş geldin " + nick + "! Başarıların artık burada görünecek.";
          setTimeout(function () { savedMsg.textContent = ""; }, 4000);
        }
      });
    }

    const lbRefreshBtn = document.getElementById("lb-refresh-btn");
    if (lbRefreshBtn) {
      lbRefreshBtn.addEventListener("click", function () {
        syncBoardFromCloud();
      });
    }

    syncFormsWithNickname();
    renderLeaderboard();
    syncBoardFromCloud();
  });
})();
