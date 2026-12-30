// כל הלוגואים שמורים במקום אחד עם שמות.
// `opticalScale` (ברירת מחדל 1) הוא התיקון האופטי הפרטני של הלוגו: הלוגו נכנס
// לתא ביחס הממדים המקורי, והמקדם מקטין סמלים דומיננטיים ומגדיל סמלים חיוורים
// או קטנים מדי בעין. הוא תמיד נשאר בתוך שטח התצוגה של התא.
// הערכים נקבעו מנתוני הקובץ עצמו (יחס תוכן, כיסוי דיו ובהירות) ולא לפי שם הלוגו.
export const logoList = [
  { url: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/f26a5145d_-2026-02-18T184914549.png", name: "ישראייר", opticalScale: 1.05 },
  { url: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/8003c0d5a_62.png", name: "תעש" },
  { url: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/dff369112_61.png", name: "קרן קיימת" },
  { url: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/a6011911e_42.png", name: "Estee Lauder" },
  { url: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/6ecb1d12e_48.png", name: "ORT" },
  { url: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/da1504162_47.png", name: "בזן" },
  { url: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/0d5a77386_2.png", name: "אלבר", opticalScale: 1.05 },
  { url: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/62d86b046_8.png", name: "בנק ישראל" },
  { url: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/ad90fe974_-2026-03-22T223323805.png", name: "ZIM" },
  { url: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/f5d33c4f1_-2026-03-23T144912129.png", name: "סלקום" },
  { url: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/3f66c2722_37.png", name: "מזרחי טפחות" },
  { url: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/440e21638_readytoboom93.png", name: "Teva" },
  { url: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/1a493167d_27.png", name: "ONE" },
  { url: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/d27a9085c_26.png", name: "רשות המסים" },
  { url: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/c078c3ee8_25.png", name: "SAP" },
  { url: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/eb5f80934_24.png", name: "מגן דוד אדום" },
  { url: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/bbde088d4_23.png", name: "מילגם" },
  { url: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/076c5871f_22.png", name: "AMOT", opticalScale: 1.10 },
  { url: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/e6509fd0a_32.png", name: "MAX" },
  { url: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/ee4dfeabe_-2026-03-22T223003872.png", name: "אלקטרה אפיקים", opticalScale: 1.18 },
  { url: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/6862cd610_-2026-03-22T184752919.png", name: "דופלט" },
  { url: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/62fa4ae8e_-2026-03-22T184709815.png", name: "בנק לאומי" },
  { url: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/be9e3de1a_-2026-03-22T184841801.png", name: "דלק" },
  { url: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/ee6b05338_-2026-04-03T180125393.png", name: "רמלאל" },
  { url: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/5f7a627b6_-2026-04-06T212635319.png", name: "HOT mobile" },
  { url: "https://media.base44.com/images/public/69e48538aaee477b09fc7b49/21b67c2fa_GreenRetroTreeRootLogoTemplate10.png", name: "הבינלאומי", opticalScale: 1.18 },
  { url: "https://media.base44.com/images/public/69e48538aaee477b09fc7b49/1b494e55d_GreenRetroTreeRootLogoTemplate8.png", name: "תדהר", opticalScale: 1.10 },
  { url: "https://media.base44.com/images/public/69e48538aaee477b09fc7b49/6bfd16a53_GreenRetroTreeRootLogoTemplate11.png", name: "איחוד הצלה" },
  { url: "https://media.base44.com/images/public/69e48538aaee477b09fc7b49/f68a0b084_GreenRetroTreeRootLogoTemplate9.png", name: "גינדי החזקות" },
];

export const allLogos = logoList.map(l => l.url);

// שורה 1 — לפי שם (מחזיר אובייקטים עם url ושם, לצורך fallback טקסט אם תמונה שבורה)
export const rowA = [
  "Teva", "סלקום", "אלקטרה אפיקים", "Estee Lauder", "קרן קיימת",
  "בנק ישראל", "ZIM", "מזרחי טפחות", "ORT", "אלבר", "בזן",
  "HOT mobile", "ONE", "MAX", "AMOT", "הבינלאומי", "תדהר",
].map(name => {
  const l = logoList.find(x => x.name === name);
  return l ? { url: l.url, name: l.name, ...(name === "אלקטרה אפיקים" ? { opticalScale: l.opticalScale } : {}) } : null;
}).filter(Boolean);

// שורה 2 — לפי שם
export const rowB = [
  "ישראייר", "תעש", "מגן דוד אדום", "SAP", "מילגם", "ONE",
  "רשות המסים", "בנק לאומי", "דלק", "רמלאל", "דופלט", "Teva",
  "ZIM", "סלקום", "איחוד הצלה", "גינדי החזקות",
].map(name => {
  const l = logoList.find(x => x.name === name);
  return l ? { url: l.url, name: l.name } : null;
}).filter(Boolean);

// מסילת לוגואים אחת — איחוד rowA ו-rowB, הסרת כפילויות אמיתיות, שמירת כל הארגונים הייחודיים.
// ששת הארגונים הראשונים מוצגים לפני יתר הלוגואים
export const railLogos = (() => {
  const seen = new Set();
  const out = [];
  const first = [
    logoList.find(l=>l.name==='מזרחי טפחות'), logoList.find(l=>l.name==='בנק לאומי'),
    {name:'דיסקונט · נציגות העובדים',url:'https://boombuy-clubs-2027.super-stork-9505.chatgpt.site/assets/club/logos/8b302d6a04281a75919138be.webp'},
    logoList.find(l=>l.name==='Teva'), logoList.find(l=>l.name==='ZIM'),
    {name:'בזק',url:'https://boombuy-clubs-2027.super-stork-9505.chatgpt.site/assets/club/logos/26af822382daa3ba3b696156.webp'}
  ];
  [...first, ...rowA, ...rowB].filter(Boolean).forEach((it) => {
    if (it.name === "מילגם") it = {...it, url:"https://boombuy-clubs-2027.super-stork-9505.chatgpt.site/assets/club/logos/milgam-logo.png", opticalScale:0.92};
    if (!seen.has(it.name)) {
      seen.add(it.name);
      out.push(it);
    }
  });
  return out;
})();