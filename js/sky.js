/* =====================================================================
   retlaanesrun.com — Celestial Sky & Firefly Canvas
   Subtle twinkling stars, warm golden fireflies, gentle parallax
===================================================================== */

(function () {
  const canvas = document.getElementById("sky-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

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
    stars.length = 0;
    fireflies.length = 0;

    const starCount = Math.min(115, Math.floor((width * height) / 14500));
    const palette = ["#f8ddd3", "#e3a89a", "#dda8b5", "#f6eef0", "#ebb950", "#8fb6d8"];

    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.45 + 0.35,
        alpha: Math.random() * 0.65 + 0.18,
        speed: Math.random() * 0.015 + 0.004,
        phase: Math.random() * Math.PI * 2,
        color: palette[i % palette.length]
      });
    }

    // Gentle fireflies ("böcekler") drifting softly across the conservatory sky
    const fireflyCount = Math.min(16, Math.max(7, Math.floor(width / 110)));
    for (let i = 0; i < fireflyCount; i++) {
      fireflies.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.22 - 0.04,
        phase: Math.random() * Math.PI * 2,
        r: Math.random() * 1.9 + 1.1
      });
    }
  }

  function isDayMode() {
    return document.documentElement.getAttribute("data-theme") === "day";
  }

  function draw(time) {
    ctx.clearRect(0, 0, width, height);
    const day = isDayMode();

    // Draw stars (night) or delicate floating sunlit dust/pollen motes (day)
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const twinkle = 0.55 + 0.45 * Math.sin(time * s.speed * 0.1 + s.phase);
      ctx.globalAlpha = day ? s.alpha * twinkle * 0.32 : s.alpha * twinkle;
      ctx.fillStyle = day ? "#c9857d" : s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();

      // Delicate constellation line near cursor
      const dx = s.x - pointer.x;
      const dy = s.y - pointer.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 115) {
        ctx.globalAlpha = (1 - dist / 115) * (day ? 0.18 : 0.28);
        ctx.strokeStyle = day ? "#b87667" : "#e3a89a";
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(pointer.x, pointer.y);
        ctx.stroke();
      }
    }

    // Draw drifting golden/olive fireflies
    for (let i = 0; i < fireflies.length; i++) {
      const f = fireflies[i];
      f.x += f.vx + Math.sin(time * 0.0007 + f.phase) * 0.16;
      f.y += f.vy + Math.cos(time * 0.0006 + f.phase) * 0.14;

      if (f.x < -20) f.x = width + 20;
      if (f.x > width + 20) f.x = -20;
      if (f.y < -20) f.y = height + 20;
      if (f.y > height + 20) f.y = -20;

      const glow = 0.35 + 0.65 * Math.abs(Math.sin(time * 0.0014 + f.phase));
      const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 5.5);
      if (day) {
        grad.addColorStop(0, "rgba(125, 145, 85, 0.55)");
        grad.addColorStop(1, "rgba(125, 145, 85, 0)");
      } else {
        grad.addColorStop(0, "rgba(235, 185, 80, 0.85)");
        grad.addColorStop(0.5, "rgba(227, 168, 154, 0.25)");
        grad.addColorStop(1, "rgba(227, 168, 154, 0)");
      }

      ctx.globalAlpha = glow * (day ? 0.55 : 0.75);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r * 5.5, 0, Math.PI * 2);
      ctx.fill();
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
