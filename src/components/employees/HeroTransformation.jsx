import React, { useState, useRef, useEffect } from "react";
import { ArrowDown } from "lucide-react";
import { HOME_HEADING, HERO_EXPLANATION } from "./homeContent";
import { motion, useScroll, useTransform } from "framer-motion";
import { scrollToId } from "./uiHelpers";
import { CHARCOAL, WARM_WHITE } from "./hero/heroShared";
import InlineLogoRail from "@/components/employees/InlineLogoRail";
import MobileHeroMedia from "@/components/employees/hero/MobileHeroMedia";

const CORAL = "#286AA0";
const EASE = [0.22, 1, 0.36, 1];

export default function HeroTransformation() {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);
  const [isNarrow, setIsNarrow] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const mediaY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);

  useEffect(() => {
    const c = () => {
      setIsMobile(window.innerWidth < 768);
      setIsNarrow(window.innerWidth <= 1024);
    };
    c();
    window.addEventListener("resize", c);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onMq = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.("change", onMq);
    return () => {
      window.removeEventListener("resize", c);
      mq.removeEventListener?.("change", onMq);
    };
  }, []);

  const inImageBtn = {
    position: "absolute",
    bottom: isMobile ? 12 : 16,
    left: "50%",
    transform: "translateX(-50%)",
    zIndex: 20,
    background: "rgba(255,255,255,0.92)",
    backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)",
    border: "1px solid rgba(23,25,29,0.10)",
    borderRadius: 999,
    height: isMobile ? 38 : 48,
    padding: isMobile ? "0 14px" : "0 22px",
    fontFamily: "var(--font-heebo)",
    fontWeight: 700,
    fontSize: isMobile ? 13 : 16,
    color: CHARCOAL,
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    whiteSpace: "nowrap",
    boxShadow: isMobile ? "0 4px 14px rgba(0,0,0,0.14)" : "0 8px 24px rgba(0,0,0,0.18)",
  };

  const btnDark = {
    background: CHARCOAL, color: "#fff", border: "none", borderRadius: 999, height: 56,
    padding: "0 26px", fontFamily: "inherit", fontWeight: 700, fontSize: "clamp(15px,1.1vw,17px)",
    cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 10,
    boxShadow: "0 8px 24px rgba(23,25,29,0.18)",
  };

  const proof = [
    { num: 300, suffix: "+", small: "ארגונים כבר איתנו", ltr: true },
    { num: 8, suffix: " מתוך 10", small: "עובדים מצטרפים תוך שבועות" },
    { num: 0, suffix: "", small: "ארגונים עזבו" },
  ];

  return (
    <section
      id="hero-transformation"
      ref={sectionRef}
      style={{ background: WARM_WHITE, direction: "rtl", paddingTop: isMobile ? 0 : 8, paddingBottom: isMobile ? 16 : 12, fontFamily: "var(--font-heebo)" }}
    >
      <style>{`
        #hero-transformation{ scroll-margin-top:90px; }
        .bb-hero-frame{position:relative;isolation:isolate;margin-inline:auto;width:100%}
        .bb-hero-frame::before,.bb-hero-frame::after{content:"";position:absolute;z-index:-1;inline-size:clamp(90px,24%,240px);block-size:clamp(66px,65%,260px);background:linear-gradient(135deg,#E2B4FC,#752CB9);opacity:.30;pointer-events:none;
          mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath fill='black' d='M11 12Q4 13 7 22L37 88Q41 97 49 89L93 30Q100 20 89 19Z'/%3E%3C/svg%3E") center/100% 100% no-repeat}
        .bb-hero-frame::before{inset-block-start:-18px;inset-inline-end:-10px;transform:rotate(-18deg)}
        .bb-hero-frame::after{inset-block-end:-16px;inset-inline-start:-10px;transform:rotate(162deg)}
        @media (max-width:768px){ #hero-transformation{ scroll-margin-top:85px; } .bb-hero-frame::before{inset-inline-end:-5px} .bb-hero-frame::after{inset-inline-start:-5px} }
      `}</style>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: isMobile ? "0 16px" : "0 32px", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <motion.div style={{ marginTop: isMobile ? 18 : 26, marginBottom: isMobile ? 16 : 28, textAlign: "center", width: "100%" }}>
          <h1 style={{ color: CHARCOAL, fontSize: "clamp(30px,6.2vw,60px)", fontWeight: 700, lineHeight: 1.14, margin: "0 auto", maxWidth: "19ch", textWrap: "balance" }}>
            {HOME_HEADING}
          </h1>
          <p style={{ color: "#3A3C42", fontSize: "clamp(16px,2.45vw,20px)", fontWeight: 400, lineHeight: 1.58, margin: "14px auto 0", maxWidth: "43ch", textWrap: "pretty" }}>
            {HERO_EXPLANATION}
          </p>
          <button type="button" className="bb-btn" onClick={() => scrollToId("club-preview")} style={{...btnDark, marginTop:20, minHeight:48, height:"auto", padding:"12px 20px"}}>
            תראו איך זה ייראה אצלכם <ArrowDown size={17} aria-hidden="true" />
          </button>
        </motion.div>

        <div className="bb-hero-frame" style={{ display: "flex", justifyContent: "center" }}>
          <motion.div style={{ width: "100%", y: (reducedMotion || isMobile) ? 0 : mediaY, scale: (reducedMotion || isMobile) ? 1 : mediaScale }}>
            <motion.div
              initial={(reducedMotion || isMobile) ? false : { scale: 0.985 }}
              animate={(reducedMotion || isMobile) ? {} : { scale: 1 }}
              transition={reducedMotion ? { duration: 0.15 } : { duration: 0.7, ease: EASE, delay: 0.45 }}
              style={{ width: "100%" }}
            >
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  maxWidth: 1100,
                  margin: "0 auto",
                  aspectRatio: "16 / 9",
                  borderRadius: isMobile ? 20 : 34,
                  overflow: "hidden",
                  boxShadow: "0 24px 70px rgba(0,0,0,0.14), 0 8px 24px rgba(0,0,0,0.08), inset 0 0 0 1px rgba(255,255,255,0.3)",
                  background: "#000",
                }}
              >
                <MobileHeroMedia reducedMotion={reducedMotion} buttonStyle={inImageBtn} />
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Proof row */}
        <div style={{ marginTop: isMobile ? 18 : 22, display: "flex", flexWrap: isMobile ? "nowrap" : "wrap", justifyContent: "center", gap: isMobile ? 10 : 28, width: "100%" }}>
          {proof.map((p) => (
            <div key={p.small} style={{ textAlign: "center", flex: isMobile ? "1 1 0" : "1 1 90px", maxWidth: 260, minWidth: 0 }}>
              <div style={{ color: CHARCOAL, fontSize: isMobile ? 22 : "clamp(20px,2.4vw,28px)", fontWeight: 800, lineHeight: 1.1 }} dir={p.ltr ? "ltr" : undefined}>
                {p.num}{p.suffix}
              </div>
              <div style={{ color: "#5A5C62", fontSize: isMobile ? 12 : "clamp(12px,1.1vw,14px)", fontWeight: 500, marginTop: 2, lineHeight: 1.3 }}>
                {p.small}
              </div>
            </div>
          ))}
        </div>

        {isNarrow && <InlineLogoRail />}
      </div>
    </section>
  );
}