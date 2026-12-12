/* =====================================================================
   retlaanesrun.com — Roaming Forest & Ocean Wildlife
   Graceful animated silhouettes of Foxes (Tilki), Horses (At), & Orcas (Orka)
   wandering peacefully around and across the page like a living forest & sea.
===================================================================== */

(function () {
  const STORAGE_KEY = "retla_wildlife_enabled";

  // Crafted minimalist artistic SVG silhouettes
  const SVG_FOX =
    '<svg viewBox="0 0 120 70" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<g class="creature-body">' +
        // Bushy swaying tail with pearl tip
        '<path class="fox-tail" d="M34 38 C18 32, 6 26, 4 38 C3 48, 18 52, 34 45 Z" fill="#d97b59"/>' +
        '<path class="fox-tail" d="M12 34 C7 35, 5 39, 8 44 C12 45, 16 42, 17 38 Z" fill="#f8ece6"/>' +
        // Torso & neck
        '<path d="M32 39 C44 33, 66 32, 82 35 C87 36, 92 28, 97 23 L103 14 L105 24 L115 28 L104 33 C98 37, 92 43, 82 46 C66 49, 44 48, 32 45 Z" fill="#e08968"/>' +
        // Ear accent & cheek
        '<path d="M98 16 L101 23 L95 23 Z" fill="#2c1d22"/>' +
        '<circle cx="104" cy="27" r="1.4" fill="#1b1216"/>' +
        // Animated legs
        '<path class="leg leg-a" d="M40 44 L36 62 L40 62 L45 45 Z" fill="#c46b4c"/>' +
        '<path class="leg leg-b" d="M48 45 L51 62 L55 62 L52 45 Z" fill="#a8553b"/>' +
        '<path class="leg leg-b" d="M74 44 L71 62 L75 62 L79 44 Z" fill="#c46b4c"/>' +
        '<path class="leg leg-a" d="M81 43 L86 62 L90 62 L85 43 Z" fill="#a8553b"/>' +
      "</g>" +
    "</svg>";

  const SVG_HORSE =
    '<svg viewBox="0 0 150 96" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<g class="creature-body">' +
        // Flowing tail
        '<path class="horse-tail" d="M34 42 C18 44, 10 58, 16 70 C21 63, 27 56, 36 52 Z" fill="#e8cfd5"/>' +
        // Body, arched neck, head
        '<path d="M34 42 C52 34, 80 34, 98 38 C105 28, 111 18, 120 12 L123 6 L126 13 C131 15, 138 22, 142 29 C139 33, 134 33, 129 30 L121 28 C117 37, 111 47, 102 53 C82 58, 52 58, 35 52 Z" fill="#f0d9d2"/>' +
        // Flowing mane
        '<path d="M98 35 C103 25, 109 16, 119 11 C113 18, 108 27, 105 36 Z" fill="#e3a89a"/>' +
        // Galloping legs
        '<path class="leg leg-a" d="M42 50 L28 82 L33 83 L48 52 Z" fill="#dfbeb6"/>' +
        '<path class="leg leg-b" d="M52 52 L56 84 L61 83 L57 52 Z" fill="#cfa9a0"/>' +
        '<path class="leg leg-b" d="M88 52 L82 84 L87 84 L94 52 Z" fill="#dfbeb6"/>' +
        '<path class="leg leg-a" d="M96 50 L114 78 L119 76 L102 48 Z" fill="#cfa9a0"/>' +
      "</g>" +
    "</svg>";

  const SVG_ORCA =
    '<svg viewBox="0 0 170 90" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<g class="orca-swim">' +
        // Dorsal fin
        '<path d="M78 32 C84 14, 92 8, 96 10 C94 20, 95 28, 98 34 Z" fill="#171923"/>' +
        // Main sleek body & tail flukes
        '<path d="M16 46 C4 38, 4 32, 10 30 C18 35, 24 41, 30 43 C48 34, 78 28, 112 31 C138 33, 156 41, 162 48 C158 56, 136 62, 108 61 C76 60, 48 56, 28 50 C20 55, 13 61, 8 63 C5 59, 9 52, 16 46 Z" fill="#1a1f2c" stroke="rgba(227,168,154,0.45)" stroke-width="1"/>' +
        // Iconic white underbelly & saddle flare
        '<path d="M56 54 C76 58, 114 60, 146 53 C140 50, 124 49, 108 51 C96 52, 92 46, 84 48 C74 51, 66 52, 56 54 Z" fill="#f3eef2"/>' +
        // White eye patch
        '<ellipse cx="136" cy="42" rx="9" ry="4" transform="rotate(-8 136 42)" fill="#f8f2f5"/>' +
        // Pectoral fin
        '<path d="M104 54 C99 66, 90 72, 85 70 C88 62, 92 56, 96 53 Z" fill="#171923"/>' +
        // Soft ripple trail
        '<path class="orca-ripple" d="M2 52 Q24 46 46 52" stroke="rgba(78,134,180,0.55)" stroke-width="1.5" stroke-linecap="round"/>' +
      "</g>" +
    "</svg>";

  function createWildlifeStage() {
    const stage = document.createElement("div");
    stage.id = "wildlife-stage";
    stage.className = "wildlife-stage";
    stage.setAttribute("aria-hidden", "true");
    document.body.appendChild(stage);

    const creatures = [
      { type: "fox",   svg: SVG_FOX,   yPct: 11, speed: 0.44, dir:  1, scale: 0.84, pauseEvery: 500 },
      { type: "horse", svg: SVG_HORSE, yPct: 21, speed: 0.74, dir: -1, scale: 0.88, pauseEvery: 860 },
      { type: "orca",  svg: SVG_ORCA,  yPct: 31, speed: 0.54, dir:  1, scale: 0.94, waveAmp: 13 },
      { type: "fox",   svg: SVG_FOX,   yPct: 40, speed: 0.39, dir: -1, scale: 0.78, pauseEvery: 610 },
      { type: "horse", svg: SVG_HORSE, yPct: 49, speed: 0.68, dir:  1, scale: 0.92, pauseEvery: 920 },
      { type: "orca",  svg: SVG_ORCA,  yPct: 58, speed: 0.58, dir: -1, scale: 1.00, waveAmp: 14 },
      { type: "fox",   svg: SVG_FOX,   yPct: 67, speed: 0.46, dir:  1, scale: 0.82, pauseEvery: 540 },
      { type: "horse", svg: SVG_HORSE, yPct: 75, speed: 0.71, dir: -1, scale: 0.84, pauseEvery: 840 },
      { type: "fox",   svg: SVG_FOX,   yPct: 82, speed: 0.36, dir: -1, scale: 0.74, pauseEvery: 680 },
      { type: "horse", svg: SVG_HORSE, yPct: 88, speed: 0.64, dir:  1, scale: 0.80, pauseEvery: 950 },
      { type: "orca",  svg: SVG_ORCA,  yPct: 93, speed: 0.48, dir:  1, scale: 0.86, waveAmp: 11 }
    ];

    const actors = creatures.map(function (cfg, idx) {
      const el = document.createElement("div");
      el.className = "wildlife-actor wildlife-" + cfg.type;
      el.innerHTML = cfg.svg;
      stage.appendChild(el);

      const startX = (idx * 290 + 120) % Math.max(800, window.innerWidth);
      return {
        cfg: cfg,
        el: el,
        x: startX,
        dir: cfg.dir,
        phase: idx * 1.35,
        pauseTicks: 0,
        stepsSincePause: idx * 140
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

          // Curious pause for foxes & horses (like real forest wildlife!)
          if (c.pauseEvery && a.pauseTicks > 0) {
            a.pauseTicks--;
            a.el.classList.add("is-paused");
          } else {
            a.el.classList.remove("is-paused");
            a.x += c.speed * a.dir;
            a.stepsSincePause++;

            if (c.pauseEvery && a.stepsSincePause > c.pauseEvery && a.x > 120 && a.x < vw - 180) {
              a.pauseTicks = 95;
              a.stepsSincePause = 0;
            }
          }

          if (a.dir === 1 && a.x > vw + 190) {
            a.x = -180;
          } else if (a.dir === -1 && a.x < -190) {
            a.x = vw + 180;
          }

          const baseY = (c.yPct / 100) * vh;
          let bobY = 0;
          let rot = 0;
          if (c.type === "orca") {
            bobY = Math.sin(time * 0.0016 + a.phase) * (c.waveAmp || 12);
            rot = Math.cos(time * 0.0016 + a.phase) * 7 * a.dir;
          } else if (c.type === "horse" && !a.el.classList.contains("is-paused")) {
            bobY = Math.abs(Math.sin(time * 0.008 + a.phase)) * -5;
          } else if (c.type === "fox" && !a.el.classList.contains("is-paused")) {
            bobY = Math.abs(Math.sin(time * 0.006 + a.phase)) * -3;
          }

          const flipX = a.dir === 1 ? 1 : -1;
          a.el.style.transform =
            "translate3d(" + a.x.toFixed(1) + "px, " + (baseY + bobY).toFixed(1) + "px, 0) " +
            "scaleX(" + flipX + ") scale(" + c.scale + ") rotate(" + (rot * flipX).toFixed(1) + "deg)";
        }
      }

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  document.addEventListener("DOMContentLoaded", createWildlifeStage);
})();
