/* =====================================================================
   retlaanesrun.com — Etimoloji Köşesi (Rastgele Kelime, Anlam & Köken)
   30 özenle seçilmiş, kökeni doğrulanmış kelime ve tarihsel yolculuğu
===================================================================== */

(function () {
  window.Retla = window.Retla || {};

  const ETYMOLOGY_WORDS = [
    {
      word: "Erdem",
      originGroup: "turkce",
      originLabel: "Eski Türkçe",
      root: "er- (olgunlaşmak, yetişmek) → erdem",
      meaning: "Ahlakın övdüğü iyilikçilik, alçakgönüllülük, yiğitlik ve doğruluk gibi yüksek niteliklerin genel adı.",
      story: "Orhun Yazıtları ve Kutadgu Bilig’de ‘hüner, olgunluk ve fazilet’ anlamında geçer. ‘Er’ kökünün yalnızca cinsiyet değil, ‘kemale ermiş insan’ anlamıyla kurduğu bağ, erdemin sonradan çalışarak kazanılan bir olgunluk olduğunu hatırlatır."
    },
    {
      word: "Şifre",
      originGroup: "arapca",
      originLabel: "Arapça → Fransızca",
      root: "ṣifr (صفر, boş · sıfır) → Fr. chiffre",
      meaning: "Gizli haberleşmeye yarayan işaretler dizisi; kilit veya koruma anahtarı.",
      story: "Arapçada ‘boş, sıfır’ anlamına gelen ‘sıfr’ kelimesi Orta Çağ’da Avrupa’ya geçerek önce rakam, sonra gizli yazı anlamında ‘chiffre / cipher’ biçimini aldı ve Türkçeye Fransızcadan ‘şifre’ olarak geri döndü."
    },
    {
      word: "Sera",
      originGroup: "avrupa",
      originLabel: "Fransızca ← Latince",
      root: "Fr. serre ← Lat. sera (sürgü, kapalı yer)",
      meaning: "Bitkilerin soğuktan korunarak yıl boyu yetiştirildiği cam veya saydam örtülü bahçe.",
      story: "Latincede ‘kapatmak, sıkıca korumak’ anlamına gelen ‘serare’ fiilinden türemiştir. Fransızcada önce ‘korunaklı yer’, ardından çiçeklerin nazikçe saklandığı cam bahçeler için kullanılmaya başlanmıştır."
    },
    {
      word: "Merak",
      originGroup: "arapca",
      originLabel: "Arapça",
      root: "m-r-ḳ (مراق) · ince düşünme, düşkünlük",
      meaning: "Bir şeyi anlamak veya öğrenmek için duyulan canlı istek; ilgi ve tutku.",
      story: "Klasik kullanımda hem ‘derin endişe’ hem de ‘bir alana tutkuyla bağlanma’ anlamlarını taşır. Bugün bilginin ve keşfetmenin en güzel ilk kıvılcımını anlatır."
    },
    {
      word: "Tebessüm",
      originGroup: "arapca",
      originLabel: "Arapça",
      root: "b-s-m (بسم) → tabassum (تَبَسُّم)",
      meaning: "Ses çıkarmadan, yalnızca dudakların ve gözlerin inceliğiyle gülümseme.",
      story: "Arapçada ‘hafifçe gülümsemek’ anlamına gelen ‘beseme’ kökünden gelir. Kahkahadan farklı olarak dingin, zarif ve kalpten gelen sessiz bir sevinci ifade eder."
    },
    {
      word: "Hikmet",
      originGroup: "arapca",
      originLabel: "Arapça",
      root: "ḥ-k-m (حكم) → ḥikma (حكمة)",
      meaning: "Bilgelik; eşyanın ve olayların ardındaki derin anlamı kavrayabilme gücü.",
      story: "Aynı kökten gelen ‘hüküm’ ve ‘hakim’ kelimeleri gibi dengeyi, ölçüyü ve yerli yerine koymayı anlatır. Hikmet, sadece çok bilmek değil; bildiğini yerli yerinde ve iyilik için kullanmaktır."
    },
    {
      word: "Yıldız",
      originGroup: "turkce",
      originLabel: "Eski Türkçe",
      root: "yal- (parlamak, alevlenmek) → yultuz",
      meaning: "Kendi ışığını yayan gök cismi.",
      story: "Eski Türkçede ‘yultuz / yulduz’ biçiminde görülür. ‘Yalın’ (alev) ve ‘yaldız’ kelimeleriyle aynı parlama kökünden gelir; karanlık gökteki ışık noktalarını betimler."
    },
    {
      word: "Deniz",
      originGroup: "turkce",
      originLabel: "Eski Türkçe",
      root: "teŋiz (enginin, uçsuz bucaksız su)",
      meaning: "Yerkürenin büyük bölümünü kaplayan, dalgalı ve engin tuzlu su kütlesi.",
      story: "Orhun Yazıtları’nda ‘tengiz’ şeklinde geçer. Macarcaya dahi Eski Türkçeden ‘tenger’ olarak geçmiş en köklü Türkçe doğa kelimelerinden biridir."
    },
    {
      word: "Ayna",
      originGroup: "farsca",
      originLabel: "Farsça",
      root: "āyīna (آیینه) ← Orta Farsça āvēnak",
      meaning: "Işığı yansıtarak karşısındakinin görüntüsünü veren parlak yüzey.",
      story: "Eski Türkçedeki karşılığı ‘közgü’dür. Farsçadan gelen ‘ayna’ kelimesi, edebiyatta yalnızca yüzü değil insanın kendi hakikatini gördüğü gönül berraklığını da simgeler."
    },
    {
      word: "Satranç",
      originGroup: "farsca",
      originLabel: "Sanskritçe → Farsça → Arapça",
      root: "Sans. çaturanga (dört kol) → Far. şatranç",
      meaning: "İki oyuncu arasında 64 kare üzerinde oynanan kadim strateji oyunu.",
      story: "Sanskritçede ‘dört bölük’ (piyade, süvari, fil, araba) anlamına gelen ‘çaturanga’dan doğdu; Farsçaya ‘çatrang’, Arapçaya ‘şatranc’ olarak geçip dünyaya yayıldı."
    },
    {
      word: "Pusula",
      originGroup: "avrupa",
      originLabel: "İtalyanca ← Latince",
      root: "İt. bussola (küçük şimşir kutu) ← Lat. buxus",
      meaning: "Yön bulmaya yarayan mıknatıslı ibreli alet; mecazen yol gösterici ilke.",
      story: "İtalyancada ‘şimşir ağacından yapılan küçük kutu’ anlamına gelen ‘bussola’ kelimesinden doğmuştur; ilk denizcilik pusulaları bu küçük ahşap kutularda saklanırdı."
    },
    {
      word: "Felsefe",
      originGroup: "yunanca",
      originLabel: "Eski Yunanca → Arapça",
      root: "phílos (sevgi) + sophía (bilgelik)",
      meaning: "Varlığı, bilgiyi, doğruluğu ve ahlakı akıl yoluyla sorgulayan düşünce geleneği.",
      story: "Kelime anlamı ‘bilgiye sahip olmak’ değil, ‘bilgeliği sevmek ve aramak’tır. Bu tevazu dolu tanım, insanın her zaman öğrenen bir yolcu olduğunu vurgular."
    },
    {
      word: "Tevazu",
      originGroup: "arapca",
      originLabel: "Arapça",
      root: "w-ḍ-ʿ (وضع, alçaltmak, yere koymak) → tawāḍuʿ",
      meaning: "Alçakgönüllülük; kendini başkalarından üstün görmeme erdemi.",
      story: "Kökü ‘yere indirmek, gösterişten arınmak’ fikrine dayanır. Kişinin kendi değerini bilmesi ama bunu kibre dönüştürmeden zarafetle taşımasıdır."
    },
    {
      word: "Sabır",
      originGroup: "arapca",
      originLabel: "Arapça",
      root: "ṣ-b-r (صبر, tutmak, direnmek)",
      meaning: "Zorluklar ve bekleyiş karşısında telaşa kapılmadan soğukkanlılıkla dayanma gücü.",
      story: "Kökünde ‘nefsi tutmak, dağılmadan ayakta durmak’ anlamı vardır. Aynı zamanda acı özsulü ‘sabır otu’ (aloe) bitkisine de dayanıklılığı sebebiyle bu ad verilmiştir."
    },
    {
      word: "Lale",
      originGroup: "farsca",
      originLabel: "Farsça",
      root: "lāla (لاله, al kırmızı çiçek)",
      meaning: "Zambakgillerden, kadeh biçimli zarif bahar çiçeği.",
      story: "Batı dillerindeki ‘tulip’ adı ise Türkçedeki ‘tülbent’ (sarık) kelimesinden gelir; Avrupalı gezginler lalenin biçimini tülbende benzettiği için bu ismi vermiştir."
    },
    {
      word: "Nilüfer",
      originGroup: "farsca",
      originLabel: "Sanskritçe → Farsça",
      root: "Sans. nīlotpala (mavi lotus) → Far. nīlūfar",
      meaning: "Durgun suların yüzeyinde açan, kökleri derinde zarif su çiçeği.",
      story: "Sanskritçede ‘koyu mavi’ anlamındaki ‘nīla’ (çivit) ve ‘lotus’ anlamındaki ‘utpala’ sözcüklerinin birleşiminden doğup Farsça üzerinden Türkçeye ulaşmıştır."
    },
    {
      word: "Orkide",
      originGroup: "yunanca",
      originLabel: "Eski Yunanca → Fransızca",
      root: "Yun. órkhis (ὄρχις) → Fr. orchidée",
      meaning: "Salepgiller ailesinden, özgün simetrisi ve zarafetiyle tanınan çiçek türü.",
      story: "Antik Yunan botanikçisi Theophrastus, bitkinin toprak altındaki ikiz yumrularına bakarak bu adı vermiştir; Anadolu’daki salep de aynı ailenin bir üyesidir."
    },
    {
      word: "Kamelya",
      originGroup: "avrupa",
      originLabel: "Yeni Latince (Kişi Adından)",
      root: "Georg Joseph Kamel (1661–1706) → Camellia",
      meaning: "Parlak koyu yeşil yapraklı, kış sonu ve baharda açan zarif çiçekli bitki.",
      story: "Ünlü botanikçi Carl Linnaeus, Filipinler’in bitkilerini büyük bir titizlikle belgeleyen eczacı ve botanikçi Georg Kamel’in anısına bu çiçeğe ‘Camellia’ adını vermiştir."
    },
    {
      word: "Kriptografi",
      originGroup: "yunanca",
      originLabel: "Eski Yunanca",
      root: "kryptós (κρυπτός, gizli) + gráphein (yazmak)",
      meaning: "Bilgiyi yetkisiz gözlerden korumak için şifreleme bilimi ve sanatı.",
      story: "‘Gizli yazı’ anlamına gelen iki Yunanca kökün birleşimidir. Antik Sparta’nın ‘scytale’ değneklerinden modern siber güvenliğe kadar binlerce yıllık bir mirastır."
    },
    {
      word: "Umut",
      originGroup: "turkce",
      originLabel: "Eski Türkçe",
      root: "um- (beklemek, arzulamak) → umut / umuç",
      meaning: "Geleceğe dair güzel bir beklenti ve içsel aydınlık duygusu.",
      story: "Eski Türkçedeki ‘um-’ fiilinden türemiştir. Farsçadan gelen ‘ümit’ ile ses benzerliği taşısa da ‘umut’ bütünüyle öz Türkçe bir sözcüktür."
    },
    {
      word: "Gökyüzü",
      originGroup: "turkce",
      originLabel: "Eski Türkçe",
      root: "kök (mavi, gök, yüce) + yüz (çehre)",
      meaning: "Güneşin, ayın ve yıldızların göründüğü engin kubbe.",
      story: "Eski Türkçede ‘kök’ kelimesi hem göğü hem mavi-yeşil rengi hem de ‘köken’ fikrini bir arada taşır. ‘Gökyüzü’ deyişi ise göğü adeta bakılan canlı bir çehre gibi şiirselleştirir."
    },
    {
      word: "Tilki",
      originGroup: "turkce",
      originLabel: "Eski Türkçe",
      root: "tilkü (Dîvânu Lugâti't-Türk)",
      meaning: "Keskin zekası, zarif kuyruğu ve çevikliğiyle bilinen orman canlısı.",
      story: "11. yüzyılda Kaşgarlı Mahmud’un sözlüğünde ‘tilkü’ biçimiyle kayıtlıdır. Anadolu ve Orta Asya masallarında merakın, kıvrak zekanın ve tetikte olmanın simgesidir."
    },
    {
      word: "Orka",
      originGroup: "yunanca",
      originLabel: "Latince ← Eski Yunanca",
      root: "Lat. orca (büyük deniz canlısı) ← Yun. óryx",
      meaning: "Yüksek sosyal zekaya ve güçlü aile bağlarına sahip siyah-beyaz okyanus yunusu.",
      story: "Romalı doğa tarihçisi Plinius’un eserlerinde ‘orca’ adıyla geçer. Bilimsel adı ‘Orcinus orca’dır; denizlerin en akıllı, işbirlikçi ve zarif canlılarından biridir."
    },
    {
      word: "Vicdan",
      originGroup: "arapca",
      originLabel: "Arapça",
      root: "w-c-d (وجد, bulmak, derinden hissetmek) → wicdān",
      meaning: "İnsanın kendi davranışlarını ahlak ölçüsüyle tarttığı içsel pusula.",
      story: "‘Bulmak ve idrak etmek’ anlamındaki ‘vecd’ kökünden gelir. Vicdan, insanın dışarıdan kimse bakmazken bile kendi içinde doğruyu bulabilme yetisidir."
    },
    {
      word: "Sohbet",
      originGroup: "arapca",
      originLabel: "Arapça",
      root: "ṣ-ḥ-b (صحب, arkadaş olmak) → ṣuḥba",
      meaning: "Dostça, içten ve karşılıklı konuşma; yoldaşlık.",
      story: "‘Sahip’ ve ‘ashab’ kelimeleriyle aynı köktendir. Kökeninde yalnızca konuşmak değil, ‘birlikte yol yürümek ve birbirine eşlik etmek’ anlamı saklıdır."
    },
    {
      word: "Bahçe",
      originGroup: "farsca",
      originLabel: "Farsça",
      root: "bāġ (باغ, bağ) + -çe (küçültme/sevgi eki)",
      meaning: "Çiçeklerin, ağaçların ve sebzelerin özenle yetiştirildiği yeşil alan.",
      story: "Farsçada ‘küçük, sevimli bağ’ anlamına gelen ‘bāġçe’den gelir. Dilimize yerleşirken yalnızca mekanı değil, insanın emek vererek güzelleştirdiği küçük dünyayı anlatır."
    },
    {
      word: "Rüzgar",
      originGroup: "farsca",
      originLabel: "Farsça",
      root: "rūz (gün) + -gār → rūzgār (zaman, devran)",
      meaning: "Havanın yer değiştirmesiyle oluşan esinti; yel.",
      story: "Çok şaşırtıcı bir anlam kayması taşır: Farsçada asıl anlamı ‘gün, çağ, zaman’dır! Zamanın hızla esip geçmesine benzetildiği için Türkçede ‘yel’ anlamını kazanmıştır."
    },
    {
      word: "Kalem",
      originGroup: "yunanca",
      originLabel: "Eski Yunanca → Arapça",
      root: "Yun. kálamos (κάλαμος, kamış) → Ar. qalam",
      meaning: "Yazı yazmaya ve çizim yapmaya yarayan araç.",
      story: "Antik çağda yazılar ucu yontulmuş kamışlarla yazıldığı için Yunancadaki ‘kamış’ sözcüğü önce Arapçaya ‘kalem’, oradan da Türkçeye yazı aracı anlamıyla geçmiştir."
    },
    {
      word: "Zümrüt",
      originGroup: "yunanca",
      originLabel: "Sanskritçe → Yunanca → Farsça/Arapça",
      root: "Yun. smáragdos → Ar. zumurrud",
      meaning: "Derin yeşil rengiyle tanınan değerli taş.",
      story: "Dünyanın en çok seyahat eden kelimelerindendir: Sanskritçe ‘marakata’dan Yunancaya ‘smaragdos’, oradan Arapçaya ‘zumurrud’, İngilizceye ‘emerald’, Türkçeye ‘zümrüt’ olarak ulaşmıştır."
    },
    {
      word: "Hayal",
      originGroup: "arapca",
      originLabel: "Arapça",
      root: "ḫ-y-l (خيل, tasavvur etmek, gölge belirmek)",
      meaning: "Zihinde canlandırılan imge, düş ve yaratıcı tasarım.",
      story: "Kökünde ‘ufukta bir siluetin belirmesi’ fikri vardır. Hem gölge oyunu (Karagöz’ün ‘hayal perdesi’) hem de insanın henüz var olmayan güzellikleri zihninde kurması bu kökten doğar."
    }
  ];

  window.Retla.ETYMOLOGY = ETYMOLOGY_WORDS;

  document.addEventListener("DOMContentLoaded", function () {
    const card = document.getElementById("etymology-card");
    const wordEl = document.getElementById("ety-word");
    const originEl = document.getElementById("ety-origin");
    const rootEl = document.getElementById("ety-root");
    const meaningEl = document.getElementById("ety-meaning");
    const storyEl = document.getElementById("ety-story");
    const counterEl = document.getElementById("ety-counter");
    const randomBtn = document.getElementById("ety-random-btn");
    const filterBtns = document.querySelectorAll(".ety-filter-btn");

    if (!wordEl || !randomBtn) return;

    let activeGroup = "all";
    let lastWord = "";
    const seen = new Set();

    function getPool() {
      if (activeGroup === "all") return ETYMOLOGY_WORDS;
      return ETYMOLOGY_WORDS.filter(function (w) {
        return w.originGroup === activeGroup;
      });
    }

    function showWord(item, animate) {
      if (!item) return;
      lastWord = item.word;
      seen.add(item.word);

      if (animate && card) {
        card.classList.add("is-swapping");
        setTimeout(function () {
          applyContent(item);
          card.classList.remove("is-swapping");
        }, 160);
      } else {
        applyContent(item);
      }
    }

    function applyContent(item) {
      wordEl.textContent = item.word;
      if (originEl) originEl.textContent = item.originLabel;
      if (rootEl) rootEl.textContent = item.root;
      if (meaningEl) meaningEl.textContent = item.meaning;
      if (storyEl) storyEl.textContent = item.story;
      if (counterEl) {
        counterEl.textContent = "Keşfedilen: " + seen.size + " / " + ETYMOLOGY_WORDS.length;
      }
    }

    function pickRandom(animate) {
      const pool = getPool();
      if (pool.length === 0) return;
      if (pool.length === 1) {
        showWord(pool[0], animate);
        return;
      }
      // Prefer unseen words first, never repeat the exact previous word
      let candidates = pool.filter(function (w) { return !seen.has(w.word); });
      if (candidates.length === 0) {
        candidates = pool.filter(function (w) { return w.word !== lastWord; });
      }
      const chosen = candidates[Math.floor(Math.random() * candidates.length)];
      showWord(chosen, animate);
    }

    randomBtn.addEventListener("click", function () {
      pickRandom(true);
    });

    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeGroup = btn.getAttribute("data-ety-filter") || "all";
        filterBtns.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        pickRandom(true);
      });
    });

    // Show a fresh random word every time the page loads!
    pickRandom(false);
  });
})();
