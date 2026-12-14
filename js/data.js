/* Sınav Kalıp Pro - soru havuzu çekirdeği
   Sorular özgün olarak, sık çıkan konu kalıpları esas alınarak yazılmıştır. */
window.SINAV_DATA = {
  meta: {
    name: "Sınav Kalıp Pro",
    version: "2.3",
    updated: "Aralık 2026",
    examWindow: "2022–2025",
    disclaimer: "Bu uygulama bağımsız bir hazırlık aracıdır, resmi kurumlarla bağlantısı yoktur."
  },
  categories: [
    { id: "ehliyet", name: "Ehliyet", color: "#3b82f6", icon: "car" },
    {
      id: "yks", name: "YKS", color: "#22b573", icon: "cap",
      tracks: [
        { id: "tyt", name: "TYT" },
        { id: "ayt", name: "AYT" }
      ]
    },
    {
      id: "kpss", name: "KPSS", color: "#e84a4f", icon: "bank",
      tracks: [
        { id: "lisans", name: "Lisans" },
        { id: "onlisans", name: "Ön Lisans" },
        { id: "ortaogretim", name: "Ortaöğretim" },
        { id: "ekpss", name: "EKPSS (Engelli)" }
      ]
    },
    {
      id: "acikogretim", name: "Açık Öğretim", color: "#f472b6", icon: "laptop",
      tracks: [
        { id: "aol", name: "AÖL (Lise)" },
        { id: "aof", name: "AÖF (Üniversite)" }
      ]
    },
    { id: "src",     name: "SRC",     color: "#a855f7", icon: "truck" },
    {
      id: "yabanci", name: "Yabancı Dil", color: "#38bdf8", icon: "globe",
      tracks: [
        { id: "yds", name: "YDS" },
        { id: "ydt", name: "YDT" },
        { id: "yokdil", name: "YÖKDİL" }
      ]
    },
    {
      id: "ingilizce", name: "İngilizce", color: "#22d3ee", icon: "chat",
      tracks: [
        { id: "a1", name: "A1" },
        { id: "a2", name: "A2" }
      ]
    },
    { id: "lgs",     name: "LGS",     color: "#f97316", icon: "book" },
    { id: "hijyen",  name: "Hijyen",  color: "#2dd4bf", icon: "shield" }
  ],
  questions: []
};
