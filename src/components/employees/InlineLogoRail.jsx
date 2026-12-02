import React, { useEffect, useState } from "react";
import { railLogos } from "@/utils/logoData";
import LogoItem from "@/components/employees/LogoItem";
import { logoCell } from "@/components/employees/layoutTokens";

// Hero (≤1024px) client marquee — built from the SAME shared LogoItem cells as the
// fixed rail, so a logo has the identical visual size in both rails. Two identical
// copies, fixed repeat width, constant speed: no jump at the loop point.
const DURATION_S = 128;

export default function InlineLogoRail() {
  const cell = logoCell(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  return (
    <div
      dir="ltr"
      className="ht-logo-viewport"
      role="region"
      aria-label="ארגונים שעובדים עם boombuy"
      tabIndex={reducedMotion ? 0 : undefined}
      style={{
        width: "100%",
        minWidth: 0,
        marginTop: 40,
        overflow: "hidden",
        WebkitMaskImage: "linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)",
        maskImage: "linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)",
      }}
    >
      <style>{`
        @keyframes ht-marq{from{transform:translate3d(0,0,0)}to{transform:translate3d(-50%,0,0)}}
        .ht-marq-track{display:flex;align-items:center;width:max-content;will-change:transform;backface-visibility:hidden;animation:ht-marq ${DURATION_S}s linear infinite}
        .ht-marq-track:hover, .ht-marq-track:focus-within{animation-play-state:paused}
        @media (prefers-reduced-motion: reduce){
          .ht-logo-viewport{overflow-x:auto !important;overflow-y:hidden}
          .ht-logo-viewport:focus-visible{outline:3px solid #131519;outline-offset:-3px;box-shadow:inset 0 0 0 5px #fff;-webkit-mask-image:none !important;mask-image:none !important}
          .ht-marq-track{animation:none;transform:none;will-change:auto}
          .ht-marq-track > div[aria-hidden="true"]{display:none !important}
        }
      `}</style>
      <div className="ht-marq-track">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1 || undefined}
            style={{ display: "flex", alignItems: "center", flex: "0 0 auto" }}
          >
            {railLogos.map((logo) => (
              <LogoItem
                key={`${copy}-${logo.name}`}
                logo={logo}
                cell={cell}
                alt={copy === 0 ? logo.name : ""}
                decorative={copy === 1}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}