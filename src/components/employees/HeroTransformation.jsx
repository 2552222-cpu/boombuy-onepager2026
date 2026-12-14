import React, { useEffect, useState } from "react";
import { ArrowDown } from "lucide-react";
import { HOME_HEADING } from "./homeContent";
import { HeroOffers } from "./FeaturedOffersSlider";
import { scrollToId } from "./uiHelpers";
import MobileHeroMedia from "@/components/employees/hero/MobileHeroMedia";
import "./hero/editorialHero.css";

const videoControl = {
  position: "absolute", bottom: 12, insetInlineStart: 12, zIndex: 2,
  background: "#fff", border: "1px solid #e9e1ef", borderRadius: 99,
  minHeight: 44, padding: "0 13px", fontFamily: "inherit", fontSize: 14, fontWeight: 650,
  color: "#17131f", cursor: "pointer", display: "inline-flex", alignItems: "center",
  justifyContent: "center", gap: 8, whiteSpace: "nowrap",
};


export function WelfareFilm() {
  const [reduceMotion, setReduceMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handle = event => setReduceMotion(event.matches);
    q.addEventListener?.("change", handle);
    return () => q.removeEventListener?.("change", handle);
  }, []);

  return (
    <section id="welfare-film" className="bb-section bb-welfare-film" aria-labelledby="bb-welfare-film-title">
      <div className="bb-welfare-film-copy">
        <h2 id="bb-welfare-film-title">איך המועדון עובד ביום־יום?</h2>
        <p>סרטון המחשה: מה צוות הרווחה בוחר, ומה העובדים רואים במועדון.</p>
      </div>
      <div className="bb-editorial-video">
        <MobileHeroMedia reducedMotion={reduceMotion} buttonStyle={videoControl} playOnView />
      </div>
    </section>
  );
}

export default function HeroTransformation() {
  const firstSentenceEnd = HOME_HEADING.indexOf(" בלי");
  return (
    <section id="hero-transformation" lang="he" dir="rtl" aria-labelledby="bb-editorial-title">
      <div className="bb-editorial-wrap">
        <div className="bb-editorial-copy">
          <h1 id="bb-editorial-title" className="bb-editorial-title">
            <span>{HOME_HEADING.slice(0, firstSentenceEnd)}</span>{' '}
            <span>{HOME_HEADING.slice(firstSentenceEnd).trim()}</span>
          </h1>
          <div className="bb-editorial-body bb-editorial-points">
            <p><strong>השליטה והבקרה אצלכם</strong></p>
            <p>אתם בוחרים מי זכאי, אילו הטבות יוצגו ומה יפורסם.</p>
            <p>אנחנו מקימים מועדון במותג שלכם, מטפלים בתפעול ובשירות, ומביאים הטבות במחירי מועדון.</p>
          </div>
          <div className="bb-editorial-actions">
            <button type="button" onClick={() => scrollToId("catalog-worlds")} className="bb-editorial-action">
              ככה זה נראה לעובדים <ArrowDown size={17} aria-hidden="true" />
            </button>
            <span className="bb-editorial-proof"><bdi dir="ltr">300+</bdi> ארגונים כבר איתנו</span>
          </div>
        </div>
        <HeroOffers />
      </div>
    </section>
  );
}
