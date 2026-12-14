import React, { useEffect, useRef } from "react";
import { ArrowLeft } from "lucide-react";
import "./catalogWorlds.css";

const worlds = [
  { id: "fashion", title: "אופנה והנעלה", src: "/images/boombuy-hoka-catalog.webp" },
  { id: "electronics", title: "חשמל ואלקטרוניקה", src: "/catalog/hisense-e79q.webp" },
  { id: "groceries", title: "לבית וליוקר המחיה", src: "https://boombuy.co.il/images/dec26-offers/saba-habib-asaf-granit-6l.webp" },
  { id: "vacations", title: "חופשות", src: "/catalog/bb-vacations.webp" },
  { id: "performances", title: "תרבות והופעות", src: "/catalog/bb-performances.webp" },
  { id: "popups", title: "ירידים ותוכן", src: "/catalog/bb-popups.webp" },
  { id: "gifts", title: "מתנות חג ויום הולדת", src: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/28d0b6e89_-2026-03-22T163901041.png" },
];

export default function CatalogWorlds() {
  const section = useRef(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    if (!motion.matches) return;
    const cards = [...section.current.querySelectorAll(".bb-catalog-world")];
    const reveal = entry => {
      entry.target.dataset.revealed = "true";
      observer.unobserve(entry.target);
    };
    const observer = new IntersectionObserver(entries => {
      entries.filter(entry => entry.isIntersecting).forEach(reveal);
    }, { threshold: 0.22 });
    cards.forEach(card => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bb-catalog-worlds" id="catalog-worlds" ref={section} aria-labelledby="bb-catalog-worlds-title">
      <div className="bb-catalog-worlds-grid">
        <div className="bb-catalog-worlds-copy">
          <h2 id="bb-catalog-worlds-title">מה מחכה לעובדים במועדון?</h2>
          <p>בחרו קטגוריה כדי לראות דוגמאות מהקטלוג</p>
        </div>
        {worlds.map(({id, title, src}, index) => (
          <a className="bb-catalog-world" key={id} id={`catalog-${id}`}
            data-world={id} data-wave={index < 2 ? "intro" : "gallery"} href={`/catalog/${id}.html`}>
            <span className="bb-catalog-world-photo"><img src={src} alt="" loading="lazy" decoding="async" /></span>
            <span className="bb-catalog-world-body">
              <span>{title}</span>
              <ArrowLeft size={17} aria-hidden="true" />
            </span>
          </a>
        ))}
      </div>
      <p className="bb-wellness-planned">וולנס: מתוכנן להיכנס החל מינואר 2027, בכפוף להשקה.</p>
    </section>
  );
}
