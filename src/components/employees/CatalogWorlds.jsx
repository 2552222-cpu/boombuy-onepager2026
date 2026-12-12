import React from "react";
import { ArrowLeft } from "lucide-react";
import "./catalogWorlds.css";

// Links open complete category pages in a single tap, with no carousel within a modal.
const worlds = [
  {
    "id": "fashion",
    "title": "אופנה",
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
    "title": "סופר",
    "desc": "קניות לבית",
    "src": "https://boombuy.co.il/images/dec26-offers/saba-habib-asaf-granit-6l.webp"
  }
];
export default function CatalogWorlds() {
  return (
    <section className="bb-catalog-worlds" id="catalog-worlds" aria-labelledby="bb-catalog-worlds-title">
      <div className="bb-catalog-worlds-copy">
        <h2 id="bb-catalog-worlds-title">מה מחכה לעובדים במועדון?</h2>
        <p>בחרו קטגוריה כדי לראות דוגמאות מהקטלוג.</p>
      </div>
      <div className="bb-catalog-worlds-grid">
        {worlds.map(({id,title,desc,src}) => (
          <a className="bb-catalog-world" key={id} href={`/catalog/${id}.html`}>
            <span className="bb-catalog-world-photo" data-world={id}><img src={src} alt="" loading="lazy" decoding="async" /></span>
            <span className="bb-catalog-world-body">
              <span className="bb-catalog-world-name">{title}</span>
              <span className="bb-catalog-world-desc">{desc}</span>
              <ArrowLeft className="bb-catalog-world-arrow" size={16} aria-hidden="true" />
            </span>
          </a>
        ))}
      </div>
      <div className="bb-catalog-brands" aria-label="מותגים מדוגמאות ההטבות">
        <span>מהמותגים שהופיעו בהטבות</span>
        <img src="/catalog/hoka-logo.png" alt="HOKA" className="bb-catalog-hoka" width={81} height={22} decoding="async" />
        <img src="/catalog/tommy-logo.svg" alt="" className="bb-catalog-tommy" width={26} height={17} decoding="async" />
        <bdi className="bb-catalog-tommy-label">Tommy Hilfiger</bdi>
      </div>
    </section>
  );
}
