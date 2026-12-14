/* =====================================================================
   retlaanesrun.com — Enchanted Watercolor Roaming Layer (js/wildlife.js)
   Old vector orcas, horses & foxes removed!
   ONLY cohesive hand-painted watercolor PNG creatures gliding magically:
   - Flower-carrying watercolor green songbirds
   - Floating woodland fairy trios
   - Trotting watercolor red woodland fox
===================================================================== */

(function () {
  const STORAGE_KEY = "retla_wildlife_enabled";

  function createEnchantedFlyers() {
    const stage = document.createElement("div");
    stage.id = "wildlife-stage";
    stage.className = "wildlife-stage";
    stage.setAttribute("aria-hidden", "true");
    document.body.appendChild(stage);

    const creatures = [
      // Flower-carrying watercolor birds gliding smoothly across the sky
      { type: "wcbird",  src: "assets/enchanted/bird-flower.png",  yPct: 12, speed: 0.78, dir:  1, scale: 0.86, waveAmp: 18, baseFacesLeft: true },
      { type: "wcbird",  src: "assets/enchanted/bird-flower.png",  yPct: 30, speed: 0.66, dir: -1, scale: 0.76, waveAmp: 15, baseFacesLeft: true },
      { type: "wcbird",  src: "assets/enchanted/bird-flower.png",  yPct: 62, speed: 0.72, dir:  1, scale: 0.80, waveAmp: 16, baseFacesLeft: true },
      // Floating woodland fairy trios drifting softly with fairy shimmer
      { type: "wcfairy", src: "assets/enchanted/fairies.png",      yPct: 22, speed: 0.34, dir: -1, scale: 0.92, waveAmp: 22, baseFacesLeft: false },
      { type: "wcfairy", src: "assets/enchanted/fairies.png",      yPct: 74, speed: 0.30, dir:  1, scale: 0.85, waveAmp: 20, baseFacesLeft: false },
      // Trotting watercolor red fox moving gently along the lower meadow
      { type: "wcfox",   src: "assets/enchanted/fox-trotting.png", yPct: 86, speed: 0.48, dir:  1, scale: 0.92, waveAmp: 0,  baseFacesLeft: false, pauseEvery: 540 }
    ];

    const actors = creatures.map(function (cfg, idx) {
      const wrap = document.createElement("div");
      wrap.className = "wildlife-actor enchanted-" + cfg.type;
      const img = document.createElement("img");
      img.src = cfg.src;
      img.alt = "";
      wrap.appendChild(img);
      stage.appendChild(wrap);

      const startX = (idx * 270 + 110) % Math.max(900, window.innerWidth);
      return {
        cfg: cfg,
        el: wrap,
        x: startX,
        dir: cfg.dir,
        phase: idx * 1.4,
        pauseTicks: 0,
        stepsSincePause: idx * 120
      };
    });

    let enabled = localStorage.getItem(STORAGE_KEY) !== "off";
    stage.classList.toggle("is-hidden", !enabled);

    const toggleBtn = document.getElementById("wildlife-toggle");
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-pressed", String(enabled));
      toggleBtn.classList.toggle("is-muted", !enabled);
      toggleBtn.addEventListener("click", function () {
        enabled = !enabled;
        localStorage.setItem(STORAGE_KEY, enabled ? "on" : "off");
        stage.classList.toggle("is-hidden", !enabled);
        toggleBtn.setAttribute("aria-pressed", String(enabled));
        toggleBtn.classList.toggle("is-muted", !enabled);
      });
    }

    function tick(time) {
      if (enabled) {
        const vw = window.innerWidth;
        const vh = window.innerHeight;

        for (let i = 0; i < actors.length; i++) {
          const a = actors[i];
          const c = a.cfg;

          if (c.pauseEvery && a.pauseTicks > 0) {
            a.pauseTicks--;
          } else {
            a.x += c.speed * a.dir;
            a.stepsSincePause++;
            if (c.pauseEvery && a.stepsSincePause > c.pauseEvery && a.x > 120 && a.x < vw - 180) {
              a.pauseTicks = 95;
              a.stepsSincePause = 0;
            }
          }

          if (a.dir === 1 && a.x > vw + 190) a.x = -180;
          else if (a.dir === -1 && a.x < -190) a.x = vw + 180;

          const baseY = (c.yPct / 100) * vh;
          let bobY = 0;
          let rot = 0;

          if (c.type === "wcbird") {
            bobY = Math.sin(time * 0.0026 + a.phase) * c.waveAmp;
            rot = Math.cos(time * 0.0026 + a.phase) * 6;
          } else if (c.type === "wcfairy") {
            bobY = Math.sin(time * 0.0018 + a.phase) * c.waveAmp;
            rot = Math.sin(time * 0.0014 + a.phase) * 4;
          } else if (c.type === "wcfox" && a.pauseTicks === 0) {
            bobY = Math.abs(Math.sin(time * 0.007 + a.phase)) * -4;
          }

          const flipX = c.baseFacesLeft ? (a.dir === 1 ? -1 : 1) : (a.dir === 1 ? 1 : -1);
          a.el.style.transform =
            "translate3d(" + a.x.toFixed(1) + "px, " + (baseY + bobY).toFixed(1) + "px, 0) " +
            "scaleX(" + flipX + ") scale(" + c.scale + ") rotate(" + (rot * flipX).toFixed(1) + "deg)";
        }
      }

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  document.addEventListener("DOMContentLoaded", createEnchantedFlyers);
})();
