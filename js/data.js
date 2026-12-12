/* =====================================================================
   retlaanesrun.com — Central Content & Configuration Store
   Nursena Alter · 14 Renk · 65 Doğrulanmış Sera Çiçeği · Tasavvuf × BDT
===================================================================== */

window.Retla = window.Retla || {};

window.Retla.DATA = {
  // Interactive Color Prism ("İçimdeki renkler" — 14 vibrant hues, no text captions)
  prismColors: {
    rosegold:   { aura: "rgba(227, 168, 154, 0.26)", accent: "#e3a89a" },
    dustypink:  { aura: "rgba(221, 168, 181, 0.28)", accent: "#dda8b5" },
    obsidian:   { aura: "rgba(130, 110, 155, 0.22)", accent: "#b59cc4" },
    olive:      { aura: "rgba(125, 145, 85, 0.28)",  accent: "#7d9155" },
    sungold:    { aura: "rgba(235, 185, 80, 0.26)",  accent: "#ebb950" },
    seablue:    { aura: "rgba(78, 134, 180, 0.28)",  accent: "#4e86b4" },
    crimson:    { aura: "rgba(207, 81, 97, 0.26)",   accent: "#cf5161" },
    lavender:   { aura: "rgba(179, 146, 214, 0.28)", accent: "#b392d6" },
    turquoise:  { aura: "rgba(44, 181, 174, 0.26)",  accent: "#2cb5ae" },
    coral:      { aura: "rgba(235, 134, 102, 0.26)", accent: "#eb8666" },
    emerald:    { aura: "rgba(62, 158, 116, 0.26)",  accent: "#3e9e74" },
    midnight:   { aura: "rgba(72, 92, 168, 0.30)",   accent: "#6d84d6" },
    plum:       { aura: "rgba(148, 66, 112, 0.28)",  accent: "#c46b9a" },
    pearl:      { aura: "rgba(242, 232, 236, 0.22)", accent: "#f2e8ec" }
  },

  // Multilingual Observatory Core Quotes (Unchanged per Nursena's request [G5])
  emblemQuotes: [
    {
      lang: "TR · Türkçe",
      text: "“Bilgi aklı aydınlatır; erdem ise o ışığı başkalarının yoluna tutar.”"
    },
    {
      lang: "EN · English",
      text: "“Knowledge illuminates the mind; virtue holds that light to another’s path.”"
    },
    {
      lang: "FR · Français",
      text: "“Le savoir éclaire l’esprit ; la vertu tend cette lumière sur le chemin d’autrui.”"
    },
    {
      lang: "RU · Русский",
      text: "“Знание освещает разум, а добродетель несёт этот свет другим.”"
    }
  ],

  // 5 Tasavvuf × Bilişsel Davranışçı Terapi (BDT) Self-Discovery Reflections
  virtues: {
    mirror: {
      id: "mirror",
      seal: "01 · Ayna & Maske",
      title: "Kendin Olabilmek",
      cbtLabel: "BDT · Zihin Aynası",
      cbtQuestion:
        "Bugün başkalarının yargısından çekindiğin için sakladığın bir duygun ya da taktığın bir maske oldu mu? Bu çekince somut bir kanıta mı dayanıyor, yoksa zihninin ürettiği bir varsayım mı?",
      sufiLabel: "Tasavvuf · Gönül Aynası",
      sufiQuestion:
        "“Kendini bilen, Rabbini bilir” sırrınca; dışarıdaki tüm alkışlar ve eleştiriler sustuğunda, kalbinin özünde kim olarak kalmak istersin?"
    },
    morse: {
      id: "morse",
      seal: "02 · Dem & Nefes",
      title: "Şimdiki Anda Kalabilmek",
      cbtLabel: "BDT · Zihin Aynası",
      cbtQuestion:
        "Şu an içini daraltan bir kaygı varsa, bu gerçekten tam bugün yaşanan bir gerçek mi; yoksa zihninin henüz gelmemiş bir yarın için yazdığı felaket senaryosu mu?",
      sufiLabel: "Tasavvuf · Gönül Aynası",
      sufiQuestion:
        "“Dem bu demdir” hâlinde; ne geçmişin pişmanlığına ne geleceğin telaşına kaçmadan, sadece şu an aldığın nefesin içinde neye şükredebilirsin?"
    },
    caesar: {
      id: "caesar",
      seal: "03 · Bakış Açısı",
      title: "Düşünce & Hüsn-i Zan",
      cbtLabel: "BDT · Zihin Aynası",
      cbtQuestion:
        "Son günlerde seni üzen bir olayı iki sütuna ayırsan: hangisi gerçekten yaşanan somut olay, hangisi senin o olaya yüklediğin otomatik yorum?",
      sufiLabel: "Tasavvuf · Gönül Aynası",
      sufiQuestion:
        "“Güzel gören güzel düşünür” penceresinden bakınca; bugün aksilik sandığın o kapının ardında sana bir şey öğretmeye çalışan gizli bir hikmet olabilir mi?"
    },
    sudoku: {
      id: "sudoku",
      seal: "04 · Denge & Şefkat",
      title: "İçsel Bütünlük",
      cbtLabel: "BDT · Zihin Aynası",
      cbtQuestion:
        "Hata yaptığında kendine yönelttiğin iç ses, çok sevdiğin bir dostuna konuşacağın kadar şefkatli mi; yoksa ‘ya hep ya hiç’ diyen sert bir yargıç gibi mi?",
      sufiLabel: "Tasavvuf · Gönül Aynası",
      sufiQuestion:
        "Güneş ile ayın aynı göğü paylaşması gibi; kendi güçlü yanların kadar kırılgan ve eksik yanlarını da bir bütünün parçası olarak sevgiyle kabul edebiliyor musun?"
    },
    tetris: {
      id: "tetris",
      seal: "05 · Esneklik & Tevekkül",
      title: "Açını Değiştirebilmek",
      cbtLabel: "BDT · Zihin Aynası",
      cbtQuestion:
        "Hayatına kontrol edemediğin bir durum düştüğünde, onu reddedip sıkışmak yerine zihninde açısını döndürerek yerleştirebileceğin yeni bir çözüm alanı var mı?",
      sufiLabel: "Tasavvuf · Gönül Aynası",
      sufiQuestion:
        "Kendi elinde olan gayret ile teslimiyet arasındaki ince çizgiyi nerede çiziyorsun; elinden geleni yaptıktan sonra kalbini rahatça bırakabiliyor musun?"
    }
  },

  // Nursena's 4 Personal Portraits
  portraits: [
    { src: "assets/me/portrait-moon-sea.jpg", alt: "Ay ışığı ve deniz kıyısında Nursena" },
    { src: "assets/me/portrait-horse.jpg", alt: "Beyaz at üzerinde Nursena" },
    { src: "assets/me/portrait-boat.jpg", alt: "Deniz ve tekne önünde Nursena" },
    { src: "assets/me/portrait-circle.jpg", alt: "Dairesel çerçeve içinde Nursena" }
  ],

  // Sera — Audited & Verified 65 Unique Square Flowers (Names Only)
  flowers: [
    { name: "Gündüzsefası", image: "assets/sera/flower-01.jpg" },
    { name: "Beyaz Gül", image: "assets/sera/flower-02.jpg" },
    { name: "Pembe Gül", image: "assets/sera/flower-03.jpg" },
    { name: "Mor Yıldız Çiçeği", image: "assets/sera/flower-04.jpg" },
    { name: "Turuncu Gül", image: "assets/sera/flower-05.jpg" },
    { name: "Mor Gül", image: "assets/sera/flower-06.jpg" },
    { name: "Krem Gül", image: "assets/sera/flower-07.jpg" },
    { name: "Sarı-Kırmızı Yıldız Çiçeği", image: "assets/sera/flower-08.jpg" },
    { name: "Kızıl Kadife Çiçeği", image: "assets/sera/flower-09.jpg" },
    { name: "Amarillis (Şövalye Yıldızı)", image: "assets/sera/flower-10.jpg" },
    { name: "Alacalı Karanfil", image: "assets/sera/flower-11.jpg" },
    { name: "Ebruli Pembe Gül", image: "assets/sera/flower-12.jpg" },
    { name: "Çizgili Sümbül (Puşkinya)", image: "assets/sera/flower-13.jpg" },
    { name: "Turuncu Kadife Çiçeği", image: "assets/sera/flower-14.jpg" },
    { name: "Şeftali Gül", image: "assets/sera/flower-15.jpg" },
    { name: "Mavi Turnagagası", image: "assets/sera/flower-16.jpg" },
    { name: "Tomurcuklu Pembe Gül", image: "assets/sera/flower-17.jpg" },
    { name: "İki Renkli Yıldız Çiçeği", image: "assets/sera/flower-18.jpg" },
    { name: "Bromelya", image: "assets/sera/flower-19.jpg" },
    { name: "Şakayık", image: "assets/sera/flower-20.jpg" },
    { name: "İki Renkli Gül", image: "assets/sera/flower-21.jpg" },
    { name: "Gülhatmi", image: "assets/sera/flower-22.jpg" },
    { name: "Sarı Kadife Çiçeği", image: "assets/sera/flower-23.jpg" },
    { name: "Krem Orkide", image: "assets/sera/flower-24.jpg" },
    { name: "Beyaz Lale", image: "assets/sera/flower-25.jpg" },
    { name: "Toz Pembe Gül", image: "assets/sera/flower-26.jpg" },
    { name: "Pembe Akşam Çiçeği", image: "assets/sera/flower-27.jpg" },
    { name: "Pembe Akasma (Klematis)", image: "assets/sera/flower-28.jpg" },
    { name: "Lila Zinya", image: "assets/sera/flower-29.jpg" },
    { name: "Kızıl Buz Çiçeği", image: "assets/sera/flower-30.jpg" },
    { name: "Kelebek Çiçeği (Gaura)", image: "assets/sera/flower-31.jpg" },
    { name: "Sonbahar Yaprağı", image: "assets/sera/flower-32.jpg" },
    { name: "Lila Kasımpatı", image: "assets/sera/flower-33.jpg" },
    { name: "Ebegümeci", image: "assets/sera/flower-34.jpg" },
    { name: "Sarı Papatya", image: "assets/sera/flower-35.jpg" },
    { name: "Beyaz Orkide", image: "assets/sera/flower-36.jpg" },
    { name: "Pembe Zakkum", image: "assets/sera/flower-37.jpg" },
    { name: "Bordo Yıldız Çiçeği", image: "assets/sera/flower-38.jpg" },
    { name: "Fuşya Gül", image: "assets/sera/flower-39.jpg" },
    { name: "Mor Buz Çiçeği", image: "assets/sera/flower-40.jpg" },
    { name: "Sarı Gül", image: "assets/sera/flower-41.jpg" },
    { name: "Gül Kurusu Gül", image: "assets/sera/flower-42.jpg" },
    { name: "Beyaz Çuha Çiçeği", image: "assets/sera/flower-43.jpg" },
    { name: "Çam Kozalağı", image: "assets/sera/flower-44.jpg" },
    { name: "Pembe Gerbera", image: "assets/sera/flower-45.jpg" },
    { name: "Gün Batımı Gülü", image: "assets/sera/flower-46.jpg" },
    { name: "Koyu Pembe Gül", image: "assets/sera/flower-47.jpg" },
    { name: "Bordo Çuha Çiçeği", image: "assets/sera/flower-48.jpg" },
    { name: "Japon Ayvası Çiçeği", image: "assets/sera/flower-49.jpg" },
    { name: "Aynısefa (Portakal Nergisi)", image: "assets/sera/flower-50.jpg" },
    { name: "Afrika Papatyası", image: "assets/sera/flower-51.jpg" },
    { name: "Yeşil Ortanca", image: "assets/sera/flower-52.jpg" },
    { name: "Çiyli Toz Pembe Gül", image: "assets/sera/flower-53.jpg" },
    { name: "Güneş Yıldız Çiçeği", image: "assets/sera/flower-54.jpg" },
    { name: "Pembe Yıldız Çiçeği", image: "assets/sera/flower-55.jpg" },
    { name: "Alacalı Gül", image: "assets/sera/flower-56.jpg" },
    { name: "Kaktüs Çiçeği (Echinopsis)", image: "assets/sera/flower-57.jpg" },
    { name: "Nar Çiçeği", image: "assets/sera/flower-58.jpg" },
    { name: "Sarı Kana (Tespih Çiçeği)", image: "assets/sera/flower-59.jpg" },
    { name: "Kiraz Çiçeği", image: "assets/sera/flower-60.jpg" },
    { name: "Pembe Zinya", image: "assets/sera/flower-61.jpg" },
    { name: "Akyıldız", image: "assets/sera/flower-62.jpg" },
    { name: "Pembe Lisyantus", image: "assets/sera/flower-63.jpg" },
    { name: "Ağaç Minesi (Lantana)", image: "assets/sera/flower-64.webp" },
    { name: "Turuncu Kozmos", image: "assets/sera/flower-65.webp" }
  ],

  gardenDrawingsCount: 36,

  // Polyglot Cards (TR / EN / FR / RU)
  polyglotCards: [
    {
      tr: "Erdem",
      en: "Virtue",
      fr: "Vertu",
      ru: "Добродетель",
      ruPron: "dobrodetel’",
      color: "var(--rosegold)"
    },
    {
      tr: "Gülümseme",
      en: "Smile",
      fr: "Sourire",
      ru: "Улыбка",
      ruPron: "ulıbka",
      color: "var(--sungold)"
    },
    {
      tr: "Gökyüzü",
      en: "Sky",
      fr: "Ciel",
      ru: "Небо",
      ruPron: "nebo",
      color: "var(--seablue)"
    },
    {
      tr: "Çiçek",
      en: "Flower",
      fr: "Fleur",
      ru: "Цветок",
      ruPron: "tsvetok",
      color: "var(--olive)"
    }
  ],

  polyglotQuiz: [
    {
      prompt: "Rusça’daki “Улыбка” (ulıbka) kelimesi Türkçe ne anlama gelir?",
      options: ["Gülümseme", "Dağ", "Şifre", "Yıldız"],
      answer: "Gülümseme",
      note: "Doğru! Улыбка = Gülümseme · EN: Smile · FR: Sourire."
    },
    {
      prompt: "Fransızca’daki “Savoir” ve “Vertu” ikilisi hangi iki kavramı anlatır?",
      options: ["Bilgi ve Erdem", "Deniz ve Dalga", "Güneş ve Ay", "Ağaç ve Çiçek"],
      answer: "Bilgi ve Erdem",
      note: "Harika! Savoir (Bilgi) & Vertu (Erdem)."
    },
    {
      prompt: "İngilizce’de “Curiosity”, Fransızca’da “Curiosité”, Rusça’da “Любопытство” hangi güzel duyguyu anlatır?",
      options: ["Merak", "Sessizlik", "Hız", "Gölge"],
      answer: "Merak",
      note: "Tam isabet! Merak, düşünmenin ve anlamanın ilk kıvılcımıdır."
    },
    {
      prompt: "Rusça’daki “Звезда” (zvezda) ve Fransızca’daki “Étoile” gökyüzündeki hangi güzelliği ifade eder?",
      options: ["Yıldız", "Bulut", "Dalga", "Yaprak"],
      answer: "Yıldız",
      note: "Bravo! Yıldızlar hem gökyüzünü hem de Mors bulmacamızı aydınlatıyor."
    }
  ],

  // Letters start empty — exclusively for visitors' own letters
  defaultLetters: [],

  morseMap: {
    A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.",
    G: "--.", H: "....", I: "..", J: ".---", K: "-.-", L: ".-..",
    M: "--", N: "-.", O: "---", P: ".--.", Q: "--.-", R: ".-.",
    S: "...", T: "-", U: "..-", V: "...-", W: ".--", X: "-..-",
    Y: "-.--", Z: "--..",
    0: "-----", 1: ".----", 2: "..---", 3: "...--", 4: "....-",
    5: ".....", 6: "-....", 7: "--...", 8: "---..", 9: "----."
  }
};
