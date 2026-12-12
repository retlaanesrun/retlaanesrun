/* =====================================================================
   retlaanesrun.com — Native HTML5 Ambient Audio Player
   Track: Buckethead — "Watching the Boats with My Dad"
   Local MP3: assets/audio/watching-the-boats-with-my-dad.mp3
   Plays immediately if browser allows autoplay, or seamlessly starts on
   the visitor's very first click/tap/key gesture!
===================================================================== */

(function () {
  const AUDIO_SRC = "assets/audio/watching-the-boats-with-my-dad.mp3";

  function formatTime(sec) {
    if (!isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return m + ":" + (s < 10 ? "0" + s : s);
  }

  document.addEventListener("DOMContentLoaded", function () {
    const widget = document.getElementById("music-widget");
    const playBtn = document.getElementById("music-play-btn");
    const statusEl = document.getElementById("music-status");
    const volSlider = document.getElementById("music-volume");
    const eqBars = document.getElementById("music-eq");
    const audio = document.getElementById("bg-audio");

    if (!widget || !audio) return;

    audio.src = AUDIO_SRC;
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = volSlider ? Number(volSlider.value) / 100 : 0.48;

    let userManuallyPaused = false;

    function updateUI() {
      const playing = !audio.paused && !audio.ended;
      if (playBtn) {
        playBtn.textContent = playing ? "❚❚" : "▶";
        playBtn.setAttribute("aria-label", playing ? "Müziği duraklat" : "Müziği çal");
      }
      if (eqBars) eqBars.classList.toggle("is-playing", playing);
      widget.classList.toggle("is-playing", playing);

      if (statusEl) {
        if (playing) {
          const timeInfo = audio.duration
            ? " · " + formatTime(audio.currentTime) + " / " + formatTime(audio.duration)
            : "";
          statusEl.textContent = "Buckethead" + timeInfo;
        } else {
          statusEl.textContent = "Dinlemek için dokun · Buckethead";
        }
      }
    }

    function tryPlay() {
      if (userManuallyPaused || !audio.paused) return;
      const p = audio.play();
      if (p && typeof p.then === "function") {
        p.then(updateUI).catch(function () {
          // Autoplay blocked by browser until first user gesture; listener below will start it
          updateUI();
        });
      }
    }

    audio.addEventListener("play", updateUI);
    audio.addEventListener("pause", updateUI);
    audio.addEventListener("timeupdate", updateUI);
    audio.addEventListener("loadedmetadata", updateUI);

    if (playBtn) {
      playBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        if (audio.paused) {
          userManuallyPaused = false;
          audio.play().then(updateUI).catch(updateUI);
        } else {
          userManuallyPaused = true;
          audio.pause();
          updateUI();
        }
      });
    }

    if (volSlider) {
      volSlider.addEventListener("input", function () {
        audio.volume = Math.max(0, Math.min(1, Number(volSlider.value) / 100));
      });
    }

    // Attempt immediate autoplay on entry
    tryPlay();

    // If browser deferred autoplay, begin smoothly on the very first interaction
    function startOnFirstGesture(e) {
      if (e.target && playBtn && (e.target === playBtn || playBtn.contains(e.target))) return;
      tryPlay();
    }
    window.addEventListener("pointerdown", startOnFirstGesture, { once: true });
    window.addEventListener("keydown", startOnFirstGesture, { once: true });

    updateUI();
  });
})();
