import React, { useEffect, useState } from "react";
import { ArrowDown } from "lucide-react";
import { HOME_HEADING, HERO_EXPLANATION } from "./homeContent";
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

export default function HeroTransformation() {
  const [reduceMotion, setReduceMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handle = event => setReduceMotion(event.matches);
    q.addEventListener?.("change", handle);
    return () => q.removeEventListener?.("change", handle);
  }, []);
  const firstSentenceEnd = HOME_HEADING.indexOf(".") + 1;

  return (
    <section id="hero-transformation" lang="he" dir="rtl" aria-labelledby="bb-editorial-title">
      <div className="bb-editorial-wrap">
        <div className="bb-editorial-copy">
          <h1 id="bb-editorial-title" className="bb-editorial-title">
            <span>{HOME_HEADING.slice(0, firstSentenceEnd)}</span>{' '}
            <span>{HOME_HEADING.slice(firstSentenceEnd).trim()}</span>
          </h1>
          <p className="bb-editorial-body">{HERO_EXPLANATION}</p>
          <div className="bb-editorial-actions">
            <button type="button" onClick={() => scrollToId("benefits")} className="bb-editorial-action">
              לראות דוגמאות להטבות <ArrowDown size={17} aria-hidden="true" />
            </button>
            <span className="bb-editorial-proof"><bdi dir="ltr">300+</bdi> ארגונים כבר איתנו</span>
          </div>
        </div>
        <div className="bb-editorial-art">
          <div className="bb-editorial-video">
            <MobileHeroMedia reducedMotion={reduceMotion} buttonStyle={videoControl} />
          </div>
        </div>
      </div>
    </section>
  );
}

