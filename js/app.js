/* =====================================================================
   retlaanesrun.com — Main Interactive Experience Controller
   HOSGELDIN Morse · Mirror Flip · 14-Color Prism · Night/Day ·
   Dual Tetris Tabs · Portraits · 65 Square Sera · Polyglot ·
   Cipher Studio · Mektup & Interactive Posta Kutusu
===================================================================== */

(function () {
  const DATA = window.Retla.DATA;
  const LETTERS_KEY = "retlaanesrun_mailbox_letters_v2";

  function reverseStr(str) {
    return Array.from(str).reverse().join("");
  }

  function toMorse(text) {
    const foldMap = {
      Ç: "C", Ğ: "G", İ: "I", I: "I", Ö: "O", Ş: "S", Ü: "U"
    };
    return text
      .toLocaleUpperCase("tr-TR")
      .split("")
      .map(function (ch) {
        if (ch === " ") return "/";
        const base = foldMap[ch] || ch;
        return DATA.morseMap[base] || "";
      })
      .filter(Boolean)
      .join(" ");
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  document.addEventListener("DOMContentLoaded", function () {
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    // ---------------------------------------------------------------
    // 0) DUAL TETRIS MODE TABS (Classic ↔ 8x15 Packing Puzzle)
    // ---------------------------------------------------------------
    window.Retla.activeTetrisTab = "classic";
    const tmodeTabs = document.querySelectorAll(".tmode-tab");
    const tmodePanels = document.querySelectorAll(".tetris-mode-panel");

    tmodeTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        const mode = tab.getAttribute("data-tmode") || "classic";
        window.Retla.activeTetrisTab = mode;

        tmodeTabs.forEach(function (t) {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });

        tmodePanels.forEach(function (panel) {
          const show = panel.id === "tmode-" + mode;
          panel.hidden = !show;
          panel.classList.toggle("is-active", show);
        });

        if (mode === "puzzle" && window.Retla.tetris && window.Retla.tetris.running && !window.Retla.tetris.paused) {
          window.Retla.tetris.togglePause();
        }
      });
    });

    // ---------------------------------------------------------------
    // 1) DAYLIGHT WONDERLAND / MOONLIT FAIRY NIGHT THEME TOGGLE
    // ---------------------------------------------------------------
    const themeToggle = document.getElementById("theme-toggle");
    const savedTheme = localStorage.getItem("retla_theme_v2");
    if (savedTheme === "day" || savedTheme === "night") {
      document.documentElement.setAttribute("data-theme", savedTheme);
    } else {
      document.documentElement.setAttribute("data-theme", "day");
    }

    if (themeToggle) {
      themeToggle.addEventListener("click", function () {
        const curr = document.documentElement.getAttribute("data-theme");
        const next = curr === "day" ? "night" : "day";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("retla_theme_v2", next);
      });
    }

    // Mobile Nav Toggle
    const navToggle = document.getElementById("nav-toggle");
    const siteNav = document.getElementById("site-nav");
    if (navToggle && siteNav) {
      navToggle.addEventListener("click", function () {
        const open = siteNav.classList.toggle("is-open");
        navToggle.setAttribute("aria-expanded", String(open));
      });
      siteNav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          siteNav.classList.remove("is-open");
          navToggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    // ---------------------------------------------------------------
    // 2) MIRROR NAME FLIP (retlaanesrun ↔ nursena alter)
    // ---------------------------------------------------------------
    const mirrorBtn = document.getElementById("mirror-title-btn");
    const mirrorDisplay = document.getElementById("mirror-display");
    const mirrorHint = document.getElementById("mirror-hint-text");
    const headerBrand = document.getElementById("header-brand");
    const headerWord = headerBrand ? headerBrand.querySelector(".brand-word") : null;
    let isMirrored = false;

    function toggleMirrorName() {
      isMirrored = !isMirrored;
      if (mirrorDisplay) {
        mirrorDisplay.classList.add("is-flipping");
        setTimeout(function () {
          mirrorDisplay.textContent = isMirrored ? "nursena alter" : "retlaanesrun";
          mirrorDisplay.classList.remove("is-flipping");
        }, 180);
      }
      if (mirrorBtn) mirrorBtn.setAttribute("aria-pressed", String(isMirrored));
      if (mirrorHint) mirrorHint.textContent = isMirrored ? "Tersten yaz" : "Aynaya tut";
      if (headerWord) {
        headerWord.textContent = isMirrored ? "nursena alter" : "retlaanesrun";
      }
    }

    if (mirrorBtn) mirrorBtn.addEventListener("click", toggleMirrorName);

    // ---------------------------------------------------------------
    // 3) HERO MORSE BEACON (Blinks "HOSGELDIN")
    // ---------------------------------------------------------------
    const beacon = document.getElementById("hero-morse-beacon");
    if (beacon) {
      // H .... | O --- | S ... | G --. | E . | L .-.. | D -.. | I .. | N -.
      const letters = ["....", "---", "...", "--.", ".", ".-..", "-..", "..", "-."];
      const pattern = [];
      letters.forEach(function (code, lIdx) {
        for (let i = 0; i < code.length; i++) {
          const onMs = code[i] === "." ? 130 : 360;
          const isLastSym = i === code.length - 1;
          const isLastLetter = lIdx === letters.length - 1;
          const offMs = isLastSym ? (isLastLetter ? 1600 : 360) : 130;
          pattern.push([onMs, offMs]);
        }
      });

      let step = 0;
      function tickBeacon() {
        const pair = pattern[step % pattern.length];
        beacon.classList.add("is-lit");
        setTimeout(function () {
          beacon.classList.remove("is-lit");
          step++;
          setTimeout(tickBeacon, pair[1]);
        }, pair[0]);
      }
      tickBeacon();
    }

    // ---------------------------------------------------------------
    // 4) INTERACTIVE 14-COLOR PRISM (No text captions)
    // ---------------------------------------------------------------
    const swatches = document.querySelectorAll(".swatch");
    swatches.forEach(function (sw) {
      sw.addEventListener("click", function () {
        const key = sw.getAttribute("data-color");
        const cfg = DATA.prismColors[key];
        if (!cfg) return;

        swatches.forEach(function (s) {
          s.classList.toggle("is-active", s === sw);
        });
        document.documentElement.style.setProperty("--aura-color", cfg.aura);
        document.documentElement.style.setProperty("--aura-accent", cfg.accent);
      });
    });

    // ---------------------------------------------------------------
    // 5) MULTILINGUAL OBSERVATORY EMBLEM (TR · EN · FR · RU)
    // ---------------------------------------------------------------
    const quoteEl = document.getElementById("emblem-quote");
    const langTagEl = document.getElementById("emblem-lang-tag");
    const cycleBtn = document.getElementById("cycle-emblem-lang");
    let quoteIdx = 0;

    if (cycleBtn && quoteEl && langTagEl) {
      cycleBtn.addEventListener("click", function () {
        quoteIdx = (quoteIdx + 1) % DATA.emblemQuotes.length;
        const item = DATA.emblemQuotes[quoteIdx];
        quoteEl.textContent = item.text;
        langTagEl.textContent = item.lang;
      });
    }

    // ---------------------------------------------------------------
    // 6) "BEN KİMİM?" COLLAPSIBLE ESSAY + SECRET MIRROR WHISPER
    // ---------------------------------------------------------------
    const essayBody = document.getElementById("essay-body");
    const essayToggleBtn = document.getElementById("essay-toggle-btn");
    if (essayBody && essayToggleBtn) {
      essayToggleBtn.addEventListener("click", function () {
        const collapsed = essayBody.classList.toggle("is-collapsed");
        const expanded = !collapsed;
        essayToggleBtn.setAttribute("aria-expanded", String(expanded));
        essayToggleBtn.textContent = expanded ? "Metni Kısalt ↑" : "Devamını Oku ↓";
      });
    }

    const whisperText = document.getElementById("whisper-text");
    const whisperBtn = document.getElementById("whisper-flip-btn");
    const whisperNormal = "Erdem gönlün ışıltısı, gülümsemek ise onun en güzel dilidir.";
    const whisperReversed = reverseStr(whisperNormal);
    let whisperFlipped = false;

    if (whisperText) whisperText.textContent = whisperReversed;
    if (whisperBtn && whisperText) {
      whisperBtn.addEventListener("click", function () {
        whisperFlipped = !whisperFlipped;
        whisperText.textContent = whisperFlipped ? whisperNormal : whisperReversed;
        whisperBtn.textContent = whisperFlipped ? "Tekrar Ters Çevir ⇄" : "Aynada Çevir ⇄";
      });
    }

    // ---------------------------------------------------------------
    // 7) LIGHTBOX HELPER (FLOWERS & PORTRAITS)
    // ---------------------------------------------------------------
    const lightboxModal = document.getElementById("flower-modal");
    const lightboxClose = document.getElementById("flower-modal-close");
    const lightboxImg = document.getElementById("modal-flower-img");
    const lightboxTitle = document.getElementById("modal-flower-title");

    function openLightbox(src, title) {
      if (!lightboxModal || !lightboxImg || !lightboxTitle) return;
      lightboxImg.src = src;
      lightboxImg.alt = title || "";
      lightboxTitle.textContent = title || "";
      lightboxModal.hidden = false;
      lightboxModal.setAttribute("aria-hidden", "false");
    }
    window.Retla.openLightbox = openLightbox;

    function closeLightbox() {
      if (!lightboxModal) return;
      lightboxModal.hidden = true;
      lightboxModal.setAttribute("aria-hidden", "true");
    }

    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    if (lightboxModal) {
      lightboxModal.addEventListener("click", function (e) {
        if (e.target === lightboxModal) closeLightbox();
      });
    }

    // ---------------------------------------------------------------
    // 8) PERSONAL PORTRAIT GALLERY
    // ---------------------------------------------------------------
    const portraitGallery = document.getElementById("portrait-gallery");
    if (portraitGallery && Array.isArray(DATA.portraits)) {
      portraitGallery.innerHTML = DATA.portraits
        .map(function (p, idx) {
          return (
            '<figure class="portrait-tile glass-card" tabindex="0" role="button" data-pidx="' + idx + '">' +
              '<img src="' + p.src + '" alt="' + p.alt + '" loading="lazy" />' +
            "</figure>"
          );
        })
        .join("");

      portraitGallery.querySelectorAll(".portrait-tile").forEach(function (tile) {
        const idx = Number(tile.getAttribute("data-pidx"));
        const p = DATA.portraits[idx];
        if (!p) return;
        tile.addEventListener("click", function () { openLightbox(p.src, "Nursena Alter"); });
        tile.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openLightbox(p.src, "Nursena Alter");
          }
        });
      });
    }

    // ---------------------------------------------------------------
    // 9) SERA — 65 EQUAL-SIZE SQUARE FLOWERS (NAMES ONLY)
    // ---------------------------------------------------------------
    const seraGrid = document.getElementById("sera-grid");
    const seraToggleBtn = document.getElementById("sera-toggle-btn");
    const INITIAL_VISIBLE = 16;
    let seraExpanded = false;

    function renderSera() {
      if (!seraGrid) return;
      const list = seraExpanded ? DATA.flowers : DATA.flowers.slice(0, INITIAL_VISIBLE);
      seraGrid.innerHTML = list
        .map(function (f, idx) {
          return (
            '<figure class="sera-square-card glass-card" tabindex="0" role="button" data-fidx="' + idx + '">' +
              '<div class="sera-square-frame">' +
                '<img src="' + f.image + '" alt="' + f.name + '" loading="lazy" />' +
              "</div>" +
              '<figcaption class="sera-square-name">' + f.name + "</figcaption>" +
            "</figure>"
          );
        })
        .join("");

      seraGrid.querySelectorAll(".sera-square-card").forEach(function (card) {
        const idx = Number(card.getAttribute("data-fidx"));
        const flower = list[idx];
        if (!flower) return;
        card.addEventListener("click", function () { openLightbox(flower.image, flower.name); });
        card.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openLightbox(flower.image, flower.name);
          }
        });
      });

      if (seraToggleBtn) {
        seraToggleBtn.textContent = seraExpanded
          ? "Daha Az Göster (İlk 16 Çiçek)"
          : "Tüm Serayı Göster (" + DATA.flowers.length + " Çiçek)";
      }
    }

    if (seraToggleBtn) {
      seraToggleBtn.addEventListener("click", function () {
        seraExpanded = !seraExpanded;
        renderSera();
      });
    }
    renderSera();

    // ---------------------------------------------------------------
    // 10) CODEX & LETTER MODALS
    // ---------------------------------------------------------------
    const codexBtn = document.getElementById("open-codex-btn");
    const codexModal = document.getElementById("codex-modal");
    const codexClose = document.getElementById("codex-modal-close");

    function closeCodex() {
      if (!codexModal) return;
      codexModal.hidden = true;
      codexModal.setAttribute("aria-hidden", "true");
    }

    if (codexBtn && codexModal) {
      codexBtn.addEventListener("click", function () {
        if (typeof window.Retla.updateCodexUI === "function") {
          window.Retla.updateCodexUI();
        }
        codexModal.hidden = false;
        codexModal.setAttribute("aria-hidden", "false");
      });
    }
    if (codexClose) codexClose.addEventListener("click", closeCodex);
    if (codexModal) {
      codexModal.addEventListener("click", function (e) {
        if (e.target === codexModal) closeCodex();
      });
    }

    const letterModal = document.getElementById("letter-modal");
    const letterModalClose = document.getElementById("letter-modal-close");

    function openLetterModal(letter) {
      if (!letterModal || !letter) return;
      document.getElementById("letter-modal-subject").textContent = letter.subject;
      document.getElementById("letter-modal-author").textContent = "Gönderen: " + letter.author;
      document.getElementById("letter-modal-date").textContent = letter.date;
      document.getElementById("letter-modal-body").innerHTML = escapeHTML(letter.body)
        .split(/\n+/)
        .map(function (p) { return "<p>" + p + "</p>"; })
        .join("");
      letterModal.hidden = false;
      letterModal.setAttribute("aria-hidden", "false");
    }

    function closeLetterModal() {
      if (!letterModal) return;
      letterModal.hidden = true;
      letterModal.setAttribute("aria-hidden", "true");
    }

    if (letterModalClose) letterModalClose.addEventListener("click", closeLetterModal);
    if (letterModal) {
      letterModal.addEventListener("click", function (e) {
        if (e.target === letterModal) closeLetterModal();
      });
    }

    window.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeLightbox();
        closeCodex();
        closeLetterModal();
      }
    });

    // ---------------------------------------------------------------
    // 11) POLYGLOT CARDS & MINI QUIZ
    // ---------------------------------------------------------------
    const polyGrid = document.getElementById("polyglot-grid");
    if (polyGrid) {
      polyGrid.innerHTML = DATA.polyglotCards
        .map(function (c) {
          return (
            '<article class="lang-card glass-card" style="border-top: 3px solid ' + c.color + '">' +
              '<div class="lang-card-head">' +
                '<span class="lang-pill">TR</span>' +
                '<span class="mono-xs">4 DİL</span>' +
              "</div>" +
              '<h3 class="lang-word">' + c.tr + "</h3>" +
              '<div class="lang-list">' +
                '<div class="lang-row"><span>EN</span><strong>' + c.en + "</strong></div>" +
                '<div class="lang-row"><span>FR</span><strong>' + c.fr + "</strong></div>" +
                '<div class="lang-row"><span>RU</span><strong>' + c.ru + '<span class="lang-pron">(' + c.ruPron + ")</span></strong></div>" +
              "</div>" +
            "</article>"
          );
        })
        .join("");
    }

    const pqQuestion = document.getElementById("pq-question");
    const pqOptions = document.getElementById("pq-options");
    const pqFeedback = document.getElementById("pq-feedback");
    const pqNextBtn = document.getElementById("pq-next-btn");
    let quizIdx = 0;

    function renderQuiz() {
      const q = DATA.polyglotQuiz[quizIdx];
      if (!q || !pqQuestion || !pqOptions) return;
      pqQuestion.textContent = q.prompt;
      if (pqFeedback) pqFeedback.textContent = "";
      pqOptions.innerHTML = q.options
        .map(function (opt) {
          return '<button type="button" class="pq-opt" data-opt="' + opt + '">' + opt + "</button>";
        })
        .join("");

      pqOptions.querySelectorAll(".pq-opt").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const picked = btn.getAttribute("data-opt");
          pqOptions.querySelectorAll(".pq-opt").forEach(function (b) {
            b.classList.remove("is-correct", "is-wrong");
          });
          if (picked === q.answer) {
            btn.classList.add("is-correct");
            if (pqFeedback) pqFeedback.textContent = "✦ " + q.note;
          } else {
            btn.classList.add("is-wrong");
            if (pqFeedback) pqFeedback.textContent = "Yaklaştın! Bir kez daha dene.";
          }
        });
      });
    }

    if (pqNextBtn) {
      pqNextBtn.addEventListener("click", function () {
        quizIdx = (quizIdx + 1) % DATA.polyglotQuiz.length;
        renderQuiz();
      });
    }
    renderQuiz();

    // ---------------------------------------------------------------
    // 12) INTERACTIVE CIPHER STUDIO
    // ---------------------------------------------------------------
    const encInput = document.getElementById("encoder-input");
    const encReverse = document.getElementById("enc-reverse");
    const encMorse = document.getElementById("enc-morse");

    function updateEncoder() {
      const val = (encInput && encInput.value.trim()) || "Sevmekten korkma";
      if (encReverse) encReverse.textContent = reverseStr(val);
      if (encMorse) encMorse.textContent = toMorse(val) || "...";
    }

    if (encInput) {
      encInput.addEventListener("input", updateEncoder);
      updateEncoder();
    }

    document.querySelectorAll(".copy-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const targetId = btn.getAttribute("data-copy");
        const el = document.getElementById(targetId);
        if (!el) return;
        const text = el.textContent;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            const orig = btn.textContent;
            btn.textContent = "Kopyalandı ✓";
            setTimeout(function () { btn.textContent = orig; }, 1600);
          });
        }
      });
    });

    // ---------------------------------------------------------------
    // 13) MEKTUP & POSTA KUTUSU (INTERACTIVE MAILBOX)
    // ---------------------------------------------------------------
    const letterForm = document.getElementById("letter-form");
    const letterAuthor = document.getElementById("letter-author");
    const letterSubject = document.getElementById("letter-subject");
    const letterBody = document.getElementById("letter-body");
    const letterSentMsg = document.getElementById("letter-sent-msg");
    const mailboxCount = document.getElementById("mailbox-count");
    const mailboxEnvelopes = document.getElementById("mailbox-envelopes");
    const mailboxToggleBtn = document.getElementById("mailbox-toggle-btn");
    const mailboxRefreshBtn = document.getElementById("mailbox-refresh-btn");

    function loadLetters() {
      try {
        const saved = JSON.parse(localStorage.getItem(LETTERS_KEY) || "null");
        if (Array.isArray(saved)) return saved;
      } catch (e) {
        // ignore
      }
      return [];
    }

    let letters = loadLetters();
    let mailboxOpen = true;

    async function syncLettersFromCloud() {
      if (!window.Retla.cloud || !window.Retla.cloud.isEnabled()) return;
      try {
        const remote = await window.Retla.cloud.fetchLetters();
        if (Array.isArray(remote)) {
          letters = remote;
          try {
            localStorage.setItem(LETTERS_KEY, JSON.stringify(letters.slice(0, 60)));
          } catch (e) {
            // ignore
          }
          renderMailbox();
        }
      } catch (err) {
        // Keep local cache if offline
      }
    }

    function renderMailbox() {
      if (mailboxCount) mailboxCount.textContent = String(letters.length);
      if (!mailboxEnvelopes) return;

      if (letters.length === 0) {
        mailboxEnvelopes.innerHTML =
          '<div class="empty-community-box">Posta kutusu henüz boş — ilk mektubu yukarıdan yazıp zarfa mühürleyebilirsin.</div>';
        return;
      }

      mailboxEnvelopes.innerHTML = letters
        .map(function (ltr, idx) {
          const preview = ltr.body.length > 90 ? ltr.body.slice(0, 90) + "…" : ltr.body;
          return (
            '<button type="button" class="envelope-card" data-lidx="' + idx + '">' +
              '<div class="envelope-flap" aria-hidden="true">' +
                '<span class="wax-seal">✦</span>' +
              "</div>" +
              '<div class="envelope-body">' +
                '<span class="mono-xs">' + escapeHTML(ltr.date) + "</span>" +
                "<strong>" + escapeHTML(ltr.subject) + "</strong>" +
                "<p>" + escapeHTML(preview) + "</p>" +
                '<span class="envelope-from">— ' + escapeHTML(ltr.author) + " · <em>Mektubu Oku →</em></span>" +
              "</div>" +
            "</button>"
          );
        })
        .join("");

      mailboxEnvelopes.querySelectorAll(".envelope-card").forEach(function (card) {
        card.addEventListener("click", function () {
          const idx = Number(card.getAttribute("data-lidx"));
          openLetterModal(letters[idx]);
        });
      });
    }

    if (mailboxRefreshBtn) {
      mailboxRefreshBtn.addEventListener("click", function () {
        syncLettersFromCloud();
      });
    }

    if (mailboxToggleBtn && mailboxEnvelopes) {
      mailboxToggleBtn.addEventListener("click", function () {
        mailboxOpen = !mailboxOpen;
        mailboxEnvelopes.hidden = !mailboxOpen;
        mailboxToggleBtn.setAttribute("aria-expanded", String(mailboxOpen));
        mailboxToggleBtn.textContent = mailboxOpen ? "Posta Kutusunu Kapat" : "Posta Kutusunu Aç 📮";
      });
    }

    if (letterForm) {
      letterForm.addEventListener("submit", async function (e) {
        e.preventDefault();
        const author = letterAuthor.value.trim();
        const subject = letterSubject.value.trim();
        const body = letterBody.value.trim();
        if (!author || !subject || !body) return;

        const now = new Date();
        const dateStr = now.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
        const newLetter = {
          id: "letter-" + Date.now(),
          author: author,
          subject: subject,
          body: body,
          date: dateStr
        };

        letters.unshift(newLetter);

        try {
          localStorage.setItem(LETTERS_KEY, JSON.stringify(letters.slice(0, 60)));
        } catch (err) {
          // ignore
        }

        letterAuthor.value = "";
        letterSubject.value = "";
        letterBody.value = "";

        if (!mailboxOpen && mailboxEnvelopes && mailboxToggleBtn) {
          mailboxOpen = true;
          mailboxEnvelopes.hidden = false;
          mailboxToggleBtn.setAttribute("aria-expanded", "true");
          mailboxToggleBtn.textContent = "Posta Kutusunu Kapat";
        }

        renderMailbox();

        if (window.Retla.leaderboard && typeof window.Retla.leaderboard.recordNote === "function") {
          window.Retla.leaderboard.recordNote(author, subject + " — " + body);
        }

        if (letterSentMsg) {
          letterSentMsg.textContent = "✦ Mektubun mühürlenip posta kutusuna bırakıldı!";
        }

        if (window.Retla.cloud && window.Retla.cloud.isEnabled()) {
          try {
            await window.Retla.cloud.insertLetter(newLetter);
            await syncLettersFromCloud();
          } catch (err) {
            if (letterSentMsg) letterSentMsg.textContent = "Mektup yerel olarak kaydedildi (bağlantı tekrar denenebilir).";
          }
        }

        if (letterSentMsg) {
          setTimeout(function () { letterSentMsg.textContent = ""; }, 4200);
        }
      });
    }

    renderMailbox();
    syncLettersFromCloud();
  });
})();
