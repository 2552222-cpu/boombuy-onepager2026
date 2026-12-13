import React from "react";
import { ArrowLeft } from "lucide-react";
import "./catalogWorlds.css";

// Links open complete category pages in a single tap, with no carousel within a modal.
const worlds = [
  {
    "id": "fashion",
    "title": "אופנה והנעלה",
    "desc": "הנעלה וביגוד",
    "src": "/images/boombuy-hoka-catalog.webp"
  },
  {
    "id": "electronics",
    "title": "חשמל ואלקטרוניקה",
    "desc": "מסכים ומוצרי חשמל",
    "src": "/catalog/hisense-e79q.webp"
  },
  {
    "id": "groceries",
    "title": "לבית וליוקר המחיה",
    "desc": "מוצרים שימושיים במחירי מועדון",
    "src": "https://boombuy.co.il/images/dec26-offers/saba-habib-asaf-granit-6l.webp"
  },
  {
    id: "vacations",
    title: "חופשות",
    desc: "חופשות בארץ ובחו״ל",
    src: "https://boombuy.co.il/images/union2026/pool.webp",
    href: "https://boombuy.co.il/UnionSolution.html#categories",
  },
  {
    id: "performances",
    title: "תרבות והופעות",
    desc: "הצגות, הופעות ובילויים",
    src: "https://boombuy.co.il/images/audience-hero/kazablan.webp",
    href: "https://boombuy.co.il/UnionSolution.html#categories",
  },
  {
    id: "popups",
    title: "ירידים ותוכן",
    desc: "ירידי פופ־אפ ותוכן לאורך השנה",
    src: "https://boombuy.co.il/images/union2026/council/boombuy-summer-fair.webp",
    href: "https://boombuy.co.il/UnionSolution.html#union-fairs",
  }
];
export default function CatalogWorlds() {
  return (
    <section className="bb-catalog-worlds" id="catalog-worlds" aria-labelledby="bb-catalog-worlds-title">
      <div className="bb-catalog-worlds-copy">
        <h2 id="bb-catalog-worlds-title">מה מחכה לעובדים במועדון?</h2>
        <p>בחרו קטגוריה כדי לראות דוגמאות מהקטלוג</p>
      </div>
      <div className="bb-catalog-worlds-grid" role="region" tabIndex={0} aria-label="קטגוריות הטבות בגלילה לרוחב">
        {worlds.map(({id,title,desc,src,href}) => (
          <a className="bb-catalog-world" key={id} href={href ?? `/catalog/${id}.html`}>
            <span className="bb-catalog-world-photo" data-world={id}><img src={src} alt="" loading="lazy" decoding="async" /></span>
            <span className="bb-catalog-world-body">
              <span className="bb-catalog-world-name">{title}</span>
              {id === "fashion" && <img src="/catalog/hoka-logo.png" alt="HOKA" width="52" height="16" className="bb-world-brand" />}
              <span className="bb-catalog-world-desc">{desc}</span>
              <ArrowLeft className="bb-catalog-world-arrow" size={16} aria-hidden="true" />
            </span>
          </a>
        ))}
      </div>

      <p className="bb-wellness-planned">וולנס: מתוכנן להיכנס החל מינואר 2027, בכפוף להשקה.</p>

      <article className="bb-catalog-gift" aria-labelledby="bb-catalog-gift-title">
        <div className="bb-catalog-gift-copy">
          <p className="bb-catalog-gift-label">הארנק הדיגיטלי של בומביי</p>
          <h3 id="bb-catalog-gift-title">מתנות חג ויום הולדת</h3>
          <p>הארנק זמין בנייד של העובדים. אתם קובעים את התקציב, והעובדים בוחרים מתנה או שובר מתוך המבחר שפתוח להם, במחירי מועדון</p>
        </div>
        <div className="bb-catalog-gift-media">
          <div className="bb-catalog-gift-photo"><img src="https://media.base44.com/images/public/69bc4105141d932b80ba9f27/28d0b6e89_-2026-03-22T163901041.png" alt="קופסת מתנה עם סרט ומבחר מתנות לבחירה" width="819" height="1024" loading="lazy" decoding="async" /></div>
        </div>
      </article>
    </section>
  );
}
