/* =====================================================================
   retlaanesrun.com — Enchanted Watercolor Storybook World (js/utopia.js)
   Every single section is framed by living, gently moving watercolor art:
   - Flickering Vintage Street Lanterns (Left & Right)
   - Weeping Willows (with Birds/Nest & Bunny) & Blooming Spring Trees
   - Glowing Fairy Treehouse Hollows & Floating Woodland Fairies
   - Lantern Gnome & Red-Hat Gnome · Red-Spotted Mushroom Clusters
   - Peeking Fawn, Standing Fawn, Majestic Antlered Stag, Hopping Frog,
     Playful Ferret, Waddling Hedgehogs, Hopping Acorn Squirrels
   - Shimmering Mossy Waterfall & White Swan · Swaying Wildflower Meadows
   - Interactive Subterranean Ant Tunnel World
===================================================================== */

(function () {
  function initEnchantedWorld() {
    const canopy = document.getElementById("utopia-canopy");
    if (!canopy) return;

    // 1. Drifting Watercolor Sun & Sky-Blue Clouds at Top Sky
    const sunCloud = document.createElement("img");
    sunCloud.src = "assets/watercolor/sun-cloud.png";
    sunCloud.alt = "";
    sunCloud.className = "wc-sun-cloud";
    canopy.appendChild(sunCloud);

    // Helper: attach an enchanted watercolor sprite cleanly inside its exact section
    // so no tree, fairy house, or creature is ever clipped at a section seam!
    function getSectionLayer(selector) {
      const sec = document.querySelector(selector);
      if (!sec) return null;
      let layer = sec.querySelector(":scope > .section-enchanted-layer");
      if (!layer) {
        layer = document.createElement("div");
        layer.className = "section-enchanted-layer";
        layer.setAttribute("aria-hidden", "true");
        sec.insertBefore(layer, sec.firstChild);
      }
      return layer;
    }

    // 2. Enchanted Watercolor Scenery Anchored Cleanly Inside Every Section
    const sectionScenery = [
      // Hero
      { sec: ".hero",      src: "assets/enchanted/lantern-left.png",    cls: "wc-lantern",    side: "left",  top: "14px",    w: 84,  delay: "0s" },
      { sec: ".hero",      src: "assets/enchanted/lantern-right.png",   cls: "wc-lantern",    side: "right", top: "14px",    w: 84,  delay: "1.3s" },
      { sec: ".hero",      src: "assets/watercolor/willow-tree.png",    cls: "wc-tree wc-willow-hero", side: "right", top: "68px", w: 315, delay: "0s" },
      { sec: ".hero",      src: "assets/watercolor/fawn.png",           cls: "wc-fawn",       side: "left",  top: "165px",   w: 136, delay: "0.4s" },

      // Section 1: anesruN sunar (Ben Kimim)
      { sec: "#hakkimda",  src: "assets/enchanted/willow-left.png",     cls: "wc-tree",       side: "left",  top: "32px",    w: 240, delay: "0.8s" },
      { sec: "#hakkimda",  src: "assets/watercolor/spring-tree.png",    cls: "wc-tree",       side: "right", top: "36px",    w: 270, delay: "1.5s" },
      { sec: "#hakkimda",  src: "assets/enchanted/gnome-lantern.png",   cls: "wc-gnome",      side: "right", bottom: "26px", w: 98,  delay: "0.5s" },

      // Section 2: Zihin Atölyesi (Bulmacalar — kept well above the bottom meadow strip!)
      { sec: "#bulmacalar", src: "assets/enchanted/mushrooms.png",      cls: "wc-mushrooms",  side: "left",  top: "34px",    w: 185, delay: "1.1s" },
      { sec: "#bulmacalar", src: "assets/enchanted/stag.png",           cls: "wc-stag",       side: "right", top: "28px",    w: 168, delay: "0.9s" },

      // Section 3: Tetris Dünyası (Fairy Treehouse lowered cleanly below meadow so full tree is visible!)
      { sec: "#tetris",    src: "assets/enchanted/fairy-treehouse.png", cls: "wc-treehouse",  side: "right", top: "42px",    w: 258, delay: "0.2s" },
      { sec: "#tetris",    src: "assets/enchanted/gnome-red.png",       cls: "wc-gnome",      side: "left",  bottom: "48px", w: 106, delay: "1.8s" },
      { sec: "#tetris",    src: "assets/enchanted/ferret.png",          cls: "wc-ferret",     side: "right", bottom: "42px", w: 114, delay: "1.4s" },

      // Section 4: Serama Hoşgeldiniz
      { sec: "#sera",      src: "assets/enchanted/lantern-left.png",    cls: "wc-lantern",    side: "left",  top: "26px",    w: 80,  delay: "0.7s" },
      { sec: "#sera",      src: "assets/enchanted/waterfall-swan.png",  cls: "wc-waterfall",  side: "right", top: "24px",    w: 252, delay: "0.6s" },
      { sec: "#sera",      src: "assets/enchanted/frog.png",            cls: "wc-frog",       side: "left",  top: "38%",     w: 102, delay: "0.3s" },
      { sec: "#sera",      src: "assets/enchanted/fawn-standing.png",   cls: "wc-fawn-stand", side: "right", top: "54%",     w: 130, delay: "1.2s" },
      { sec: "#sera",      src: "assets/enchanted/willow-left.png",     cls: "wc-tree",       side: "left",  bottom: "36px", w: 235, delay: "1.1s" },

      // Section 5: Dört Dilde Kelimeler
      { sec: "#diller",    src: "assets/watercolor/spring-tree.png",    cls: "wc-tree",       side: "left",  top: "28px",    w: 245, delay: "1.6s" },
      { sec: "#diller",    src: "assets/enchanted/lantern-right.png",   cls: "wc-lantern",    side: "right", top: "24px",    w: 80,  delay: "2.1s" },

      // Section 6: Etimoloji Köşesi
      { sec: "#etimoloji", src: "assets/enchanted/fairy-treehouse.png", cls: "wc-treehouse",  side: "right", top: "30px",    w: 246, delay: "0.4s" },
      { sec: "#etimoloji", src: "assets/enchanted/mushrooms.png",       cls: "wc-mushrooms",  side: "left",  bottom: "24px", w: 180, delay: "0.7s" },

      // Section 7: Mektup
      { sec: "#mektup",    src: "assets/enchanted/willow-left.png",     cls: "wc-tree",       side: "left",  top: "30px",    w: 230, delay: "1.0s" },
      { sec: "#mektup",    src: "assets/enchanted/waterfall-swan.png",  cls: "wc-waterfall",  side: "right", top: "26px",    w: 242, delay: "1.7s" },

      // Section 8: Bana Bir Koyun Çiz
      { sec: "#koyun",     src: "assets/enchanted/stag.png",            cls: "wc-stag",       side: "left",  top: "30px",    w: 162, delay: "0.9s" },
      { sec: "#koyun",     src: "assets/enchanted/gnome-lantern.png",   cls: "wc-gnome",      side: "right", bottom: "28px", w: 96,  delay: "0.5s" },

      // Section 9: Gezginler
      { sec: "#siralama",  src: "assets/enchanted/frog.png",            cls: "wc-frog",       side: "left",  top: "36px",    w: 96,  delay: "0.4s" },
      { sec: "#siralama",  src: "assets/enchanted/fawn-standing.png",   cls: "wc-fawn-stand", side: "right", top: "30px",    w: 124, delay: "1.3s" }
    ];

    sectionScenery.forEach(function (s) {
      const layer = getSectionLayer(s.sec);
      if (!layer) return;
      const img = document.createElement("img");
      img.src = s.src;
      img.alt = "";
      img.loading = "lazy";
      img.className = s.cls + " utopia-" + s.side;
      if (s.top) img.style.top = s.top;
      if (s.bottom) img.style.bottom = s.bottom;
      img.style.width = s.w + "px";
      img.style.animationDelay = s.delay;
      layer.appendChild(img);
    });

    // 4. Hopping Watercolor Acorn Squirrels
    const squirrelConfigs = [
      { side: "right", top: "490px", rangeX: 105, rangeY: 40, speed: 0.70, phase: 0.3, w: 92 },
      { side: "left",  top: "34%",   rangeX: 110, rangeY: 34, speed: 0.64, phase: 2.1, w: 86 },
      { side: "right", top: "75%",   rangeX: 100, rangeY: 38, speed: 0.68, phase: 4.0, w: 88 }
    ];

    const squirrels = squirrelConfigs.map(function (cfg) {
      const img = document.createElement("img");
      img.src = "assets/watercolor/squirrel.png";
      img.alt = "";
      img.loading = "lazy";
      img.className = "wc-squirrel wc-sq-" + cfg.side;
      img.style.top = cfg.top;
      img.style.width = cfg.w + "px";
      canopy.appendChild(img);
      return { cfg: cfg, el: img };
    });

    // 5. Waddling Watercolor Hedgehogs
    const hedgehogConfigs = [
      { top: "640px", basePct: 0.64, range: 165, speed: 0.42, phase: 0.0, w: 90 },
      { top: "68%",   basePct: 0.16, range: 135, speed: 0.36, phase: 2.5, w: 84 }
    ];

    const hedgehogs = hedgehogConfigs.map(function (cfg) {
      const img = document.createElement("img");
      img.src = "assets/watercolor/hedgehog.png";
      img.alt = "";
      img.loading = "lazy";
      img.className = "wc-hedgehog";
      img.style.top = cfg.top;
      img.style.width = cfg.w + "px";
      canopy.appendChild(img);
      return { cfg: cfg, el: img };
    });

    function animateCritters(t) {
      const vw = window.innerWidth;

      for (let i = 0; i < squirrels.length; i++) {
        const s = squirrels[i];
        const c = s.cfg;
        const wave = Math.sin(t * 0.0007 * c.speed + c.phase);
        const dir = Math.cos(t * 0.0007 * c.speed + c.phase) >= 0 ? 1 : -1;
        const offsetX = ((wave + 1) / 2) * c.rangeX;
        const hopY = Math.abs(Math.sin(t * 0.009 + c.phase)) * -10 + Math.cos(t * 0.001 + c.phase) * (c.rangeY * 0.3);
        const x = c.side === "left" ? offsetX : -offsetX;
        const flip = (c.side === "left" ? dir : -dir);
        s.el.style.transform =
          "translate3d(" + x.toFixed(1) + "px, " + hopY.toFixed(1) + "px, 0) scaleX(" + flip + ")";
      }

      for (let j = 0; j < hedgehogs.length; j++) {
        const h = hedgehogs[j];
        const c = h.cfg;
        const wave = Math.sin(t * 0.00055 * c.speed + c.phase);
        const movingRight = Math.cos(t * 0.00055 * c.speed + c.phase) >= 0;
        const x = Math.max(12, Math.min(vw - 110, vw * c.basePct + wave * c.range));
        const waddle = Math.sin(t * 0.012 + c.phase) * 3.5;
        const bob = Math.abs(Math.sin(t * 0.012 + c.phase)) * -3;
        const flip = movingRight ? -1 : 1;
        h.el.style.transform =
          "translate3d(" + x.toFixed(1) + "px, " + bob.toFixed(1) + "px, 0) scaleX(" + flip + ") rotate(" + (waddle * flip).toFixed(1) + "deg)";
      }

      requestAnimationFrame(animateCritters);
    }

    requestAnimationFrame(animateCritters);

    // 6. Swaying Watercolor Wildflower Meadows at Hero & Puzzles horizons
    const heroHorizon = document.querySelector(".horizon-art");
    if (heroHorizon) {
      const strip = document.createElement("div");
      strip.className = "wc-meadow-strip";
      strip.innerHTML =
        '<img src="assets/watercolor/meadow-border.png" alt="" class="wc-meadow-img" />' +
        '<img src="assets/watercolor/meadow-border.png" alt="" class="wc-meadow-img wc-meadow-flip" />';
      heroHorizon.appendChild(strip);
    }

    const puzzleSection = document.getElementById("bulmacalar");
    if (puzzleSection) {
      const strip2 = document.createElement("div");
      strip2.className = "wc-section-meadow";
      strip2.setAttribute("aria-hidden", "true");
      strip2.innerHTML =
        '<img src="assets/watercolor/meadow-border.png" alt="" class="wc-meadow-img" />' +
        '<img src="assets/watercolor/meadow-border.png" alt="" class="wc-meadow-img wc-meadow-flip" />';
      puzzleSection.appendChild(strip2);
    }
  }

  // ===================================================================
  // INTERACTIVE SUBTERRANEAN ANT TUNNEL WORLD
  // ===================================================================
  function initAntTunnelWorld() {
    const canvas = document.getElementById("ant-world-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let W = 0;
    const H = 220;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let nodes = [];
    let edges = [];
    let ants = [];
    let digPuffs = [];
    let digProgress = 0;

    function buildInitialTunnels() {
      const pad = 40;
      const span = Math.max(320, W - pad * 2);
      nodes = [
        { x: pad + span * 0.12, y: 42 },
        { x: pad + span * 0.18, y: 102 },
        { x: pad + span * 0.30, y: 158 },
        { x: pad + span * 0.42, y: 108 },
        { x: pad + span * 0.50, y: 42 },
        { x: pad + span * 0.56, y: 164 },
        { x: pad + span * 0.70, y: 112 },
        { x: pad + span * 0.82, y: 158 },
        { x: pad + span * 0.88, y: 42 },
        { x: pad + span * 0.24, y: 190 },
        { x: pad + span * 0.68, y: 192 }
      ];

      edges = [
        [0, 1], [1, 2], [2, 3], [3, 4],
        [3, 5], [5, 6], [6, 7], [7, 8],
        [1, 3], [2, 9], [5, 10], [6, 10]
      ];

      ants = [];
      const antCount = Math.min(32, Math.max(16, Math.floor(W / 42)));
      for (let i = 0; i < antCount; i++) {
        ants.push({
          edgeIdx: i % edges.length,
          t: Math.random(),
          dir: Math.random() > 0.5 ? 1 : -1,
          speed: 0.0045 + Math.random() * 0.0045,
          carrying: i % 3 === 0 ? (i % 6 === 0 ? "#ffd166" : "#80ed99") : null
        });
      }
    }

    function resize() {
      W = canvas.parentElement ? canvas.parentElement.clientWidth : window.innerWidth;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildInitialTunnels();
    }

    canvas.addEventListener("click", function (e) {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = Math.max(66, Math.min(H - 18, e.clientY - rect.top));

      let bestIdx = 0;
      let bestD = Infinity;
      for (let i = 0; i < nodes.length; i++) {
        const d = Math.hypot(nodes[i].x - x, nodes[i].y - y);
        if (d < bestD) { bestD = d; bestIdx = i; }
      }
      if (nodes.length < 36) {
        const newIdx = nodes.length;
        nodes.push({ x: x, y: y });
        edges.push([bestIdx, newIdx]);
        for (let k = 0; k < 10; k++) {
          digPuffs.push({
            x: x, y: y,
            vx: (Math.random() - 0.5) * 2.2,
            vy: (Math.random() - 0.5) * 2.2,
            life: 1
          });
        }
      }
    });

    function drawBackground() {
      const soil = ctx.createLinearGradient(0, 36, 0, H);
      soil.addColorStop(0, "#8a6244");
      soil.addColorStop(0.45, "#67462d");
      soil.addColorStop(1, "#4a2f1c");
      ctx.fillStyle = soil;
      ctx.fillRect(0, 34, W, H - 34);

      ctx.fillStyle = "rgba(255, 232, 200, 0.09)";
      for (let x = 18; x < W; x += 54) {
        ctx.beginPath();
        ctx.arc(x, 78 + ((x * 13) % 115), 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      const grass = ctx.createLinearGradient(0, 0, 0, 42);
      grass.addColorStop(0, "#86cc68");
      grass.addColorStop(1, "#5ca348");
      ctx.fillStyle = grass;
      ctx.fillRect(0, 22, W, 20);

      ctx.strokeStyle = "#9de07c";
      ctx.lineWidth = 2;
      for (let x = 10; x < W; x += 18) {
        ctx.beginPath();
        ctx.moveTo(x, 24);
        ctx.quadraticCurveTo(x - 3, 12, x + ((x % 3) - 1) * 5, 10 + (x % 6));
        ctx.stroke();
      }

      [0.08, 0.36, 0.63, 0.92].forEach(function (pct) {
        const mx = W * pct;
        ctx.fillStyle = "#fff5eb";
        ctx.fillRect(mx - 4, 15, 8, 12);
        ctx.fillStyle = "#df5a64";
        ctx.beginPath();
        ctx.arc(mx, 16, 11, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(mx - 4, 11, 1.8, 0, Math.PI * 2);
        ctx.arc(mx + 3, 10, 2.0, 0, Math.PI * 2);
        ctx.arc(mx + 6, 14, 1.4, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.strokeStyle = "rgba(150, 108, 72, 0.55)";
      ctx.lineWidth = 2.2;
      for (let x = 90; x < W; x += 210) {
        ctx.beginPath();
        ctx.moveTo(x, 40);
        ctx.quadraticCurveTo(x + 12, 66, x - 6, 92);
        ctx.stroke();
      }
    }

    function drawTunnels() {
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      ctx.strokeStyle = "#352012";
      ctx.lineWidth = 22;
      edges.forEach(function (e) {
        const a = nodes[e[0]], b = nodes[e[1]];
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      });

      ctx.strokeStyle = "#c4966a";
      ctx.lineWidth = 15;
      edges.forEach(function (e) {
        const a = nodes[e[0]], b = nodes[e[1]];
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      });

      nodes.forEach(function (n, idx) {
        if (n.y < 50) return;
        ctx.fillStyle = "#352012";
        ctx.beginPath();
        ctx.arc(n.x, n.y, idx === 2 || idx === 5 || idx === 7 ? 18 : 11, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#d1a479";
        ctx.beginPath();
        ctx.arc(n.x, n.y, idx === 2 || idx === 5 || idx === 7 ? 14 : 8, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function drawAnt(x, y, angle, carrying) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.fillStyle = "#22140d";
      ctx.beginPath();
      ctx.ellipse(-4.5, 0, 2.8, 2.0, 0, 0, Math.PI * 2);
      ctx.ellipse(0, 0, 2.0, 1.5, 0, 0, Math.PI * 2);
      ctx.ellipse(3.6, 0, 1.9, 1.7, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "#22140d";
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(-1, -1.5); ctx.lineTo(-2.5, -4);
      ctx.moveTo(-1, 1.5);  ctx.lineTo(-2.5, 4);
      ctx.moveTo(1, -1.5);  ctx.lineTo(2, -4);
      ctx.moveTo(1, 1.5);   ctx.lineTo(2, 4);
      ctx.moveTo(5, -0.8);  ctx.lineTo(7.5, -2.5);
      ctx.moveTo(5, 0.8);   ctx.lineTo(7.5, 2.5);
      ctx.stroke();

      if (carrying) {
        ctx.fillStyle = carrying;
        ctx.beginPath();
        ctx.arc(6.5, 0, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function pickNextEdge(currentNodeIdx, prevEdgeIdx) {
      const connected = [];
      for (let i = 0; i < edges.length; i++) {
        if (edges[i][0] === currentNodeIdx || edges[i][1] === currentNodeIdx) connected.push(i);
      }
      if (connected.length === 0) return prevEdgeIdx;
      const other = connected.filter(function (i) { return i !== prevEdgeIdx; });
      const pool = other.length > 0 ? other : connected;
      return pool[Math.floor(Math.random() * pool.length)];
    }

    function tick() {
      ctx.clearRect(0, 0, W, H);
      drawBackground();
      drawTunnels();

      digProgress++;
      if (digProgress % 26 === 0 && nodes.length > 9) {
        const tip = nodes[nodes.length - 1];
        digPuffs.push({
          x: tip.x + (Math.random() - 0.5) * 10,
          y: tip.y + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 1.1,
          vy: -0.6 - Math.random() * 0.8,
          life: 1
        });
      }

      for (let i = 0; i < ants.length; i++) {
        const ant = ants[i];
        ant.t += ant.speed * ant.dir;
        const edge = edges[ant.edgeIdx];
        if (!edge) continue;

        if (ant.t >= 1 || ant.t <= 0) {
          const arrivedNode = ant.t >= 1 ? edge[1] : edge[0];
          const nextIdx = pickNextEdge(arrivedNode, ant.edgeIdx);
          const nextEdge = edges[nextIdx];
          ant.edgeIdx = nextIdx;
          if (nextEdge[0] === arrivedNode) { ant.t = 0.01; ant.dir = 1; }
          else { ant.t = 0.99; ant.dir = -1; }
        }

        const curEdge = edges[ant.edgeIdx];
        const a = nodes[curEdge[0]];
        const b = nodes[curEdge[1]];
        const x = a.x + (b.x - a.x) * ant.t;
        const y = a.y + (b.y - a.y) * ant.t;
        const angle = Math.atan2((b.y - a.y) * ant.dir, (b.x - a.x) * ant.dir);
        drawAnt(x, y, angle, ant.carrying);
      }

      for (let i = digPuffs.length - 1; i >= 0; i--) {
        const p = digPuffs[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.025;
        if (p.life <= 0) { digPuffs.splice(i, 1); continue; }
        ctx.fillStyle = "rgba(240, 206, 164, " + (p.life * 0.85).toFixed(2) + ")";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(tick);
    }

    window.addEventListener("resize", resize);
    resize();
    requestAnimationFrame(tick);
  }

  document.addEventListener("DOMContentLoaded", function () {
    initEnchantedWorld();
    initAntTunnelWorld();
  });
})();
