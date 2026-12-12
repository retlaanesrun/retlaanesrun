/* =====================================================================
   retlaanesrun.com — Friends' Hand-Drawn Botanical Garden Layer
   Places all 36 transparent PNG drawings from her friends gracefully
   along the outer borders & lush garden meadow ribbons of the website.
===================================================================== */

(function () {
  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  document.addEventListener("DOMContentLoaded", function () {
    const count = (window.Retla && window.Retla.DATA && window.Retla.DATA.gardenDrawingsCount) || 36;

    // 1. Place 24 drawings gracefully down the left & right botanical edges of the page
    const borderLayer = document.getElementById("garden-border-layer");
    if (borderLayer) {
      const edgeCount = 24;
      for (let i = 1; i <= edgeCount; i++) {
        const img = document.createElement("img");
        img.src = "assets/garden/drawing-" + pad2(i) + ".png";
        img.alt = "Arkadaş çizimi çiçek #" + i;
        img.loading = "lazy";
        img.className = "garden-flora " + (i % 2 === 1 ? "garden-left" : "garden-right");

        // Distribute evenly from top (3%) to bottom (95%) of the document
        const pct = 2.5 + ((i - 1) / (edgeCount - 1)) * 93;
        const size = 76 + ((i * 23) % 58); // 76px – 134px organic variety
        const rot = ((i % 2 === 1 ? 1 : -1) * (5 + ((i * 7) % 16)));
        const delay = ((i * 0.45) % 5).toFixed(2);
        const dur = (5.5 + (i % 4) * 1.1).toFixed(1);

        img.style.top = pct.toFixed(2) + "%";
        img.style.width = size + "px";
        img.style.setProperty("--rot", rot + "deg");
        img.style.animationDelay = delay + "s";
        img.style.animationDuration = dur + "s";

        borderLayer.appendChild(img);
      }
    }

    // 2. Place the remaining 12 drawings (25..36) plus soft accents in a blooming bottom garden bed
    //    above the footer so EVERY SINGLE friend's drawing blooms visibly!
    const meadow = document.getElementById("garden-meadow");
    if (meadow) {
      for (let i = 1; i <= count; i++) {
        const wrap = document.createElement("div");
        wrap.className = "meadow-flower";
        wrap.style.animationDelay = ((i * 0.18) % 3.5).toFixed(2) + "s";

        const img = document.createElement("img");
        img.src = "assets/garden/drawing-" + pad2(i) + ".png";
        img.alt = "Arkadaşımın çizdiği çiçek #" + i;
        img.loading = "lazy";

        wrap.appendChild(img);
        meadow.appendChild(wrap);
      }
    }
  });
})();
