import React, { useEffect, useRef, useState } from "react";
import { base44 } from "@/api/base44Client";
import NormalizedLogo from "@/components/employees/NormalizedLogo";
import { motion } from "framer-motion";
import { RevealHeading, RevealBlock, EASE } from "./motion";
import { SECTION } from "./layoutTokens";
import PaginationDots from "@/components/employees/PaginationDots";

const BG = SECTION.BG_MIST;
const CHARCOAL = SECTION.CHARCOAL;

import { TESTIMONIALS as ITEMS } from "@/components/employees/testimonialsData";

function Card({ t }) {
  const lines = t.text.split("\n");
  return (
    <figure className="tm-card">
      <div className="tm-logo" dir="ltr">
        {t.logo && <NormalizedLogo src={t.logo} alt="" height={36} maxWidth={138} />}
      </div>
      <blockquote className="tm-quote">
        {lines.map((line, i) => (
          <p key={i}>{line === "בומביי? מקצוענים!!" ? <strong>{line}</strong> :
            line.endsWith("ממליצה בחום.") ?
              <>{line.slice(0, -"ממליצה בחום.".length)}<strong>ממליצה בחום.</strong></> : line}</p>
        ))}
      </blockquote>
      <figcaption className="tm-credit">
        <p className="tm-name">{t.name}</p>
        <p className="tm-role">{t.role}</p>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  const sectionRef = useRef(null);
  const firedView = useRef(false);
  const scrollerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const c = () => setIsMobile(window.innerWidth < 768);
    c();
    window.addEventListener("resize", c);
    return () => window.removeEventListener("resize", c);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !firedView.current) {
            firedView.current = true;
            try { base44.analytics.track({ eventName: "testimonials_viewed" }); } catch (err) { /* ignore */ }
            io.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const onScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const center = el.getBoundingClientRect().left + el.clientWidth / 2;
    let best = 0, bestD = Infinity;
    Array.from(el.children).forEach((child, i) => {
      const cc = child.getBoundingClientRect().left + child.clientWidth / 2;
      const d = Math.abs(cc - center);
      if (d < bestD) { bestD = d; best = i; }
    });
    setActive(best);
  };

  return (
    <section
      id="testimonials"
      className="bb-section"
      ref={sectionRef}
      dir="rtl"
      style={{ background: BG, fontFamily: "var(--font-heebo), Heebo, Arial, sans-serif", scrollMarginTop: 90, overflow: "hidden" }}
    >
      <style>{`
        #testimonials .tm-card{margin:0;min-width:0;height:100%;box-sizing:border-box;background:#fff;border-radius:20px;box-shadow:0 6px 24px rgba(19,21,25,.055);padding:clamp(20px,3vw,32px);display:flex;flex-direction:column;align-items:stretch;text-align:start}
        #testimonials .tm-logo{height:42px;display:flex;align-items:center;justify-content:flex-end;margin-block-end:16px}
        #testimonials .tm-quote{margin:0 0 18px;color:#17191D;font-size:clamp(16px,1.66vw,19px);font-weight:400;line-height:1.65;overflow-wrap:anywhere}
        #testimonials .tm-quote p{margin:0;text-wrap:wrap}
        #testimonials .tm-quote p+p{margin-block-start:5px}
        #testimonials .tm-quote strong{font-weight:700}
        #testimonials .tm-credit{padding-block-start:13px;border-block-start:1px solid #e7e8eb;margin-block-start:auto}
        #testimonials .tm-name{margin:0;color:#17191D;font-size:16px;font-weight:700;line-height:1.45}
        #testimonials .tm-role{margin:2px 0 0;color:#50545b;font-size:14px;font-weight:400;line-height:1.5;overflow-wrap:anywhere}
        #testimonials .tm-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;margin-block-start:36px}
        #testimonials .tm-grid > div:last-child:nth-child(odd){grid-column:1/-1;width:100%;max-width:calc((100% - 20px)/2);justify-self:center}
        #testimonials .tm-scroller:focus-visible{outline:2px solid #131519;outline-offset:-2px;border-radius:10px}
        #testimonials .tm-scroller::-webkit-scrollbar{display:none}
        @media(max-width:767px){ #testimonials{scroll-margin-top:72px} }
      `}</style>

      <div style={{ maxWidth: 1000, margin: "0 auto", textAlign: "center", padding: "0 16px" }}>
        <RevealBlock
          style={{ color: SECTION.CORAL_TEXT, fontWeight: SECTION.KICKER_WEIGHT, fontSize: SECTION.KICKER_SIZE, letterSpacing: "-0.01em", margin: "0 0 8px" }}
        >
          מה אומרים מי שכבר שדרגו?
        </RevealBlock>

        <RevealHeading
          as="h2"
          amount={0.2}
          style={{ color: CHARCOAL, fontSize: "clamp(26px,4vw,52px)", fontWeight: 800, lineHeight: 1.12, letterSpacing: "-0.025em", margin: 0, textWrap: "balance" }}
        >
          העובדים מרגישים את ההבדל. וגם <span style={{ color: SECTION.CORAL_TEXT }}>הארגון</span>.
        </RevealHeading>

        {isMobile ? (
          <>
            <div
              ref={scrollerRef}
              onScroll={onScroll}
              className="tm-scroller"
              role="region"
              aria-label="המלצות של ארגונים"
              tabIndex={0}
              style={{
                display: "flex",
                alignItems: "stretch",
                gap: 12,
                marginTop: 30,
                overflowX: "auto",
                scrollSnapType: "x mandatory",
                WebkitOverflowScrolling: "touch",
                scrollbarWidth: "none",
                padding: 0,
              }}
            >
              {ITEMS.map((t) => (
                <div
                  key={t.name}
                  style={{
                    scrollSnapAlign: "start",
                    flex: "0 0 100%",
                    minWidth: 0,
                  }}
                >
                  <Card t={t} />
                </div>
              ))}
            </div>
            <div style={{ marginTop: 18 }}>
              <PaginationDots count={ITEMS.length} active={active} label="עבור להמלצה" onSelect={(i) => {
                const child = scrollerRef.current?.children[i];
                child?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", inline: "start", block: "nearest" });
              }} />
            </div>
          </>
        ) : (
          <div className="tm-grid">
            {ITEMS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={false}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: EASE, delay: i * 0.08 }}
                style={{ height: "100%" }}
              >
                <Card t={t} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}