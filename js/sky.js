/* =====================================================================
   retlaanesrun.com — Wonderland Living Sky Canvas
   Day (Default Utopia): Fluffy drifting clouds, warm sunrays, pink
   cherry-blossom petals & fluttering colorful butterflies.
   Night: Enchanted moonlit fairy sky with stars & golden fireflies.
===================================================================== */

(function () {
  const canvas = document.getElementById("sky-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  const clouds = [];
  const petals = [];
  const butterflies = [];
  const stars = [];
  const fireflies = [];
  const pointer = { x: -999, y: -999 };

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed();
  }

  function seed() {
    clouds.length = 0;
    petals.length = 0;
    butterflies.length = 0;
    stars.length = 0;
    fireflies.length = 0;

    // 9 layered volumetric drifting clouds
    const cloudCount = Math.max(6, Math.min(11, Math.floor(width / 155)));
    for (let i = 0; i < cloudCount; i++) {
      clouds.push({
        x: Math.random() * (width + 320) - 160,
        y: 38 + Math.random() * (height * 0.62),
        scale: 0.65 + Math.random() * 0.95,
        speed: 0.14 + Math.random() * 0.24,
        alpha: 0.55 + Math.random() * 0.34,
        puffs: [
          { dx: -44, dy: 8, r: 28 },
          { dx: -18, dy: -8, r: 38 },
          { dx: 18, dy: -6, r: 34 },
          { dx: 48, dy: 8, r: 26 },
          { dx: 0, dy: 12, r: 32 }
        ]
      });
    }

    // 22 gentle cherry-blossom petals drifting in the Wonderland breeze
    const petalCount = Math.min(26, Math.max(12, Math.floor(width / 65)));
    const petalColors = ["#ffc2d4", "#ffdae6", "#f8a8c2", "#fff0f5", "#ffd6a5"];
    for (let i = 0; i < petalCount; i++) {
      petals.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 3.2 + Math.random() * 3.5,
        vx: 0.25 + Math.random() * 0.45,
        vy: 0.28 + Math.random() * 0.42,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.03,
        phase: Math.random() * Math.PI * 2,
        color: petalColors[i % petalColors.length]
      });
    }

    // 9 colorful butterflies fluttering playfully
    const bfColors = ["#ff8fab", "#ffd166", "#72efdd", "#c77dff", "#ff9f1c", "#80ed99"];
    const bfCount = Math.min(10, Math.max(5, Math.floor(width / 170)));
    for (let i = 0; i < bfCount; i++) {
      butterflies.push({
        x: Math.random() * width,
        y: 70 + Math.random() * (height * 0.72),
        vx: (Math.random() > 0.5 ? 1 : -1) * (0.45 + Math.random() * 0.45),
        vy: (Math.random() - 0.5) * 0.3,
        phase: Math.random() * Math.PI * 2,
        size: 6 + Math.random() * 4,
        color: bfColors[i % bfColors.length]
      });
    }

    // Night-mode stars & fireflies
    const starCount = Math.min(110, Math.floor((width * height) / 15000));
    const starCols = ["#fff4d6", "#ffd6e4", "#c8ecff", "#f8ddd3", "#ebb950"];
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.5 + 0.4,
        alpha: Math.random() * 0.65 + 0.22,
        speed: Math.random() * 0.015 + 0.005,
        phase: Math.random() * Math.PI * 2,
        color: starCols[i % starCols.length]
      });
    }

    for (let i = 0; i < 18; i++) {
      fireflies.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.26,
        phase: Math.random() * Math.PI * 2,
        r: 1.4 + Math.random() * 1.8
      });
    }
  }

  function isNightMode() {
    return document.documentElement.getAttribute("data-theme") === "night";
  }

  function drawCloud(c, night) {
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.scale(c.scale, c.scale);
    ctx.globalAlpha = night ? c.alpha * 0.16 : c.alpha;

    for (let i = 0; i < c.puffs.length; i++) {
      const p = c.puffs[i];
      const grad = ctx.createRadialGradient(p.dx - 6, p.dy - 8, 4, p.dx, p.dy, p.r * 1.35);
      if (night) {
        grad.addColorStop(0, "rgba(215, 210, 255, 0.7)");
        grad.addColorStop(1, "rgba(120, 130, 195, 0)");
      } else {
        grad.addColorStop(0, "rgba(255, 255, 255, 0.96)");
        grad.addColorStop(0.65, "rgba(244, 250, 255, 0.72)");
        grad.addColorStop(1, "rgba(220, 240, 255, 0)");
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.dx, p.dy, p.r * 1.35, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawSun(time) {
    const sx = width - Math.min(140, width * 0.14);
    const sy = 96;
    const pulse = 1 + Math.sin(time * 0.0012) * 0.05;

    ctx.save();
    const glow = ctx.createRadialGradient(sx, sy, 8, sx, sy, 130 * pulse);
    glow.addColorStop(0, "rgba(255, 249, 205, 0.95)");
    glow.addColorStop(0.32, "rgba(255, 226, 130, 0.55)");
    glow.addColorStop(0.7, "rgba(255, 214, 138, 0.14)");
    glow.addColorStop(1, "rgba(255, 214, 138, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(sx, sy, 130 * pulse, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#fff6c2";
    ctx.beginPath();
    ctx.arc(sx, sy, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawButterfly(b, time) {
    const flap = Math.abs(Math.sin(time * 0.014 + b.phase));
    ctx.save();
    ctx.translate(b.x, b.y);
    const angle = Math.atan2(b.vy, b.vx);
    ctx.rotate(angle * 0.25);

    ctx.fillStyle = b.color;
    ctx.globalAlpha = 0.88;
    // Left & right wings flapping
    ctx.beginPath();
    ctx.ellipse(-b.size * 0.45, -b.size * 0.2, b.size * (0.45 + flap * 0.55), b.size * 0.65, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(b.size * 0.45, -b.size * 0.2, b.size * (0.45 + flap * 0.55), b.size * 0.65, 0.4, 0, Math.PI * 2);
    ctx.fill();

    // Lower delicate wing tips
    ctx.globalAlpha = 0.72;
    ctx.beginPath();
    ctx.ellipse(-b.size * 0.35, b.size * 0.4, b.size * (0.3 + flap * 0.35), b.size * 0.42, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(b.size * 0.35, b.size * 0.4, b.size * (0.3 + flap * 0.35), b.size * 0.42, 0.2, 0, Math.PI * 2);
    ctx.fill();

    // Tiny body
    ctx.fillStyle = "#2b2028";
    ctx.fillRect(-1, -b.size * 0.45, 2, b.size * 0.95);
    ctx.restore();
  }

  function draw(time) {
    ctx.clearRect(0, 0, width, height);
    const night = isNightMode();

    if (night) {
      // Twinkling stars in Moonlit Fairy Forest mode
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const tw = 0.55 + 0.45 * Math.sin(time * s.speed * 0.1 + s.phase);
        ctx.globalAlpha = s.alpha * tw;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    } else {
      drawSun(time);
    }

    // Drifting clouds
    for (let i = 0; i < clouds.length; i++) {
      const c = clouds[i];
      c.x += c.speed;
      if (c.x > width + 180) {
        c.x = -180;
        c.y = 38 + Math.random() * (height * 0.58);
      }
      drawCloud(c, night);
    }

    // Cherry-blossom petals
    for (let i = 0; i < petals.length; i++) {
      const p = petals[i];
      p.x += p.vx + Math.sin(time * 0.0012 + p.phase) * 0.35;
      p.y += p.vy;
      p.rot += p.vrot;
      if (p.y > height + 20) { p.y = -18; p.x = Math.random() * width; }
      if (p.x > width + 20) p.x = -18;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = night ? 0.45 : 0.82;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.r * 1.45, p.r * 0.85, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    if (night) {
      // Glowing fireflies at night
      for (let i = 0; i < fireflies.length; i++) {
        const f = fireflies[i];
        f.x += f.vx + Math.sin(time * 0.0008 + f.phase) * 0.2;
        f.y += f.vy + Math.cos(time * 0.0007 + f.phase) * 0.16;
        if (f.x < -20) f.x = width + 20;
        if (f.x > width + 20) f.x = -20;
        if (f.y < -20) f.y = height + 20;
        if (f.y > height + 20) f.y = -20;

        const glow = 0.35 + 0.65 * Math.abs(Math.sin(time * 0.0016 + f.phase));
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 6);
        grad.addColorStop(0, "rgba(255, 224, 118, 0.92)");
        grad.addColorStop(1, "rgba(255, 224, 118, 0)");
        ctx.globalAlpha = glow * 0.85;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * 6, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      // Fluttering butterflies in Daylight Wonderland
      for (let i = 0; i < butterflies.length; i++) {
        const b = butterflies[i];
        const dx = b.x - pointer.x;
        const dy = b.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 90 && dist > 1) {
          b.x += (dx / dist) * 1.4;
          b.y += (dy / dist) * 1.4;
        }
        b.x += b.vx;
        b.y += Math.sin(time * 0.003 + b.phase) * 0.65;

        if (b.vx > 0 && b.x > width + 30) b.x = -24;
        if (b.vx < 0 && b.x < -30) b.x = width + 24;
        if (b.y < 40) b.y = 40;
        if (b.y > height - 60) b.y = height - 60;
        drawButterfly(b, time);
      }
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", function (e) {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
  });
  window.addEventListener("mouseleave", function () {
    pointer.x = -999;
    pointer.y = -999;
  });

  resize();
  requestAnimationFrame(draw);
})();
