/* =====================================================================
   retlaanesrun.com — Lightweight Supabase REST Cloud Client
   Zero dependencies · Safe fallback to localStorage if unconfigured
===================================================================== */

(function () {
  window.Retla = window.Retla || {};

  function getCfg() {
    const cfg = window.Retla.CLOUD_CONFIG || {};
    const url = (cfg.url || "")
      .trim()
      .replace(/\/+$/, "")
      .replace(/\/rest\/v1$/i, "");
    const key = (cfg.anonKey || "").trim();
    return { url: url, key: key, enabled: Boolean(url && key) };
  }

  async function request(path, options) {
    const cfg = getCfg();
    if (!cfg.enabled) return null;

    const baseHeaders = {
      apikey: cfg.key,
      "Content-Type": "application/json"
    };
    // Only attach Authorization Bearer for legacy JWT anon keys;
    // modern sb_publishable_ keys authenticate via the apikey header.
    if (cfg.key.indexOf("eyJ") === 0) {
      baseHeaders.Authorization = "Bearer " + cfg.key;
    }

    const headers = Object.assign(
      baseHeaders,
      (options && options.headers) || {}
    );

    const res = await fetch(cfg.url + "/rest/v1/" + path, {
      method: (options && options.method) || "GET",
      headers: headers,
      body: options && options.body ? JSON.stringify(options.body) : undefined
    });

    if (!res.ok) {
      throw new Error("Cloud request failed (" + res.status + ")");
    }
    if (res.status === 204) return true;
    const text = await res.text();
    return text ? JSON.parse(text) : true;
  }

  window.Retla.cloud = {
    isEnabled: function () {
      return getCfg().enabled;
    },

    // --- LETTERS (MEKTUP & POSTA KUTUSU) ---
    fetchLetters: async function () {
      const rows = await request("letters?select=id,author,subject,body,date_label,created_at&order=created_at.desc&limit=60");
      if (!Array.isArray(rows)) return null;
      return rows.map(function (r) {
        return {
          id: "cloud-" + r.id,
          author: r.author,
          subject: r.subject,
          body: r.body,
          date: r.date_label || new Date(r.created_at).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" })
        };
      });
    },

    insertLetter: async function (letter) {
      return request("letters", {
        method: "POST",
        headers: { Prefer: "return=representation" },
        body: {
          author: letter.author,
          subject: letter.subject,
          body: letter.body,
          date_label: letter.date
        }
      });
    },

    // --- SHEEP (KÜÇÜK PRENS KOYUN SÜRÜSÜ) ---
    fetchSheep: async function () {
      const rows = await request("sheep?select=id,author,note,img,created_at&order=created_at.desc&limit=60");
      if (!Array.isArray(rows)) return null;
      return rows.map(function (r) {
        return {
          id: "cloud-" + r.id,
          author: r.author,
          note: r.note,
          img: r.img
        };
      });
    },

    insertSheep: async function (item) {
      return request("sheep", {
        method: "POST",
        headers: { Prefer: "return=representation" },
        body: {
          author: item.author,
          note: item.note,
          img: item.img
        }
      });
    },

    // --- TRAVELERS (GEZGİNLER SIRALAMASI) ---
    fetchTravelers: async function () {
      const rows = await request("travelers?select=*&order=updated_at.desc&limit=80");
      if (!Array.isArray(rows)) return null;
      return rows.map(function (r) {
        return {
          nickname: r.nickname,
          avatar: r.avatar || "✦",
          note: r.note || "",
          puzzles: Array.isArray(r.puzzles) ? r.puzzles : [],
          tetrisBestScore: Number(r.tetris_best_score) || 0,
          packingBest: Number(r.packing_best) || 0,
          packingSolved: Boolean(r.packing_solved),
          sheepImg: r.sheep_img || "",
          sheepNote: r.sheep_note || ""
        };
      });
    },

    upsertTraveler: async function (entry) {
      if (!entry || !entry.nickname) return null;
      const key = entry.nickname.trim().toLocaleLowerCase("tr-TR");
      return request("travelers?on_conflict=nickname_key", {
        method: "POST",
        headers: { Prefer: "resolution=merge-duplicates,return=representation" },
        body: {
          nickname_key: key,
          nickname: entry.nickname.trim(),
          avatar: entry.avatar || "✦",
          note: entry.note || "",
          puzzles: Array.isArray(entry.puzzles) ? entry.puzzles : [],
          tetris_best_score: Number(entry.tetrisBestScore) || 0,
          packing_best: Number(entry.packingBest) || 0,
          packing_solved: Boolean(entry.packingSolved),
          sheep_img: entry.sheepImg || "",
          sheep_note: entry.sheepNote || "",
          updated_at: new Date().toISOString()
        }
      });
    }
  };
})();
