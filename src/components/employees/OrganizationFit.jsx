import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { scrollToId } from "./uiHelpers";
import { RevealHeading, RevealBlock } from "./motion";
import { readLeadSource } from "@/lib/leadSource";
import { trackLinkedInConversion } from "@/lib/linkedin";
import { LINKEDIN_CONV_LEAD } from "@/lib/siteConfig";
import { WEEKLY_PILOT } from "./homeContent";

const BG = "#FFFFFF";
const CHARCOAL = "#17191D";
const CORAL = "#F47A5A";
const WHITE = "#FFFFFF";
const EASE = [0.22, 1, 0.36, 1];

const QUESTIONS = [
  {
    key: "orgSize",
    prompt: "כמה עובדים יש בארגון?",
    options: ["עד 100", "101 עד 500", "501 עד 1,000", "יותר מ-1,000"],
  },
  {
    key: "welfareState",
    prompt: "איך נראית הרווחה אצלכם היום?",
    options: [
      "בעיקר מתנות בחגים",
      "מתנות ואתר בחירה",
      "הטבות ופעילויות לאורך השנה",
      "מספר פתרונות וספקים שונים",
    ],
  },
  {
    key: "upgradeGoal",
    prompt: "מה תרצו לשדרג?",
    options: [
      "להפחית עומס תפעולי",
      "לתת לעובדים יותר באותו תקציב",
      "להגדיל מחוברות לאורך השנה",
      "לשדרג את חוויית מתנות החג",
      WEEKLY_PILOT.leadGoal,
    ],
  },
];

const TOTAL_STEPS = 4; // 3 questions + details form

function genSessionId() {
  try {
    if (window.crypto && window.crypto.randomUUID) return window.crypto.randomUUID();
  } catch (e) {
    /* ignore */
  }
  return "fit-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
}

const inputStyle = {
  width: "100%",
  height: 52,
  borderRadius: 14,
  border: "1px solid rgba(19,21,25,0.14)",
  padding: "0 16px",
  fontSize: 16,
  fontFamily: "inherit",
  color: CHARCOAL,
  background: WHITE,
  boxSizing: "border-box",
  outline: "none",
};

const labelStyle = {
  display: "block",
  fontSize: 15,
  fontWeight: 600,
  color: "#3A3C42",
  marginBottom: 6,
  textAlign: "right",
};

export default function OrganizationFit() {
  const sectionRef = useRef(null);
  const firedView = useRef(false);
  const firedStarted = useRef(false);
  const successRef = useRef(null);

  const [step, setStep] = useState(0); // 0..2 questions, 3 = details form
  const [answers, setAnswers] = useState({});
  const [form, setForm] = useState({ fullName: "", orgName: "", phone: "", email: "", consent: false });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Lock that lasts the WHOLE step transition (not a short timer). Cleared only when
  // the entering element's animation completes — see onEnterDone.
  const lockRef = useRef(false);
  const submittedRef = useRef(false); // prevents double submission
  const submittingRef = useRef(false); // synchronous submit lock
  // Stable submit id per lead — reused on retry of the SAME lead (lets a server-side
  // dedup work). Not a browser-only idempotency lock.
  const sessionIdRef = useRef("");
  // The key of whichever step is currently rendered (so the entering element's
  // onAnimationComplete — not the exiting one's — clears the lock).
  const currentKeyRef = useRef("q-0");

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !firedView.current) {
            firedView.current = true;
            try {
              base44.analytics.track({ eventName: "organization_fit_viewed" });
            } catch (err) {
              /* ignore */
            }
            io.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onMq = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.("change", onMq);
    return () => mq.removeEventListener?.("change", onMq);
  }, []);

  const qDur = reducedMotion ? 0.01 : 0.4;
  const isQuestion = step < 3;
  const isForm = step === 3;
  const choosingGoals = QUESTIONS[step]?.key === "upgradeGoal";
  const selectedGoals = answers.upgradeGoal || [];
  const currentKey = submitted ? "success" : isForm ? "form" : `q-${step}`;
  currentKeyRef.current = currentKey;

  // Clear the transition lock only when the ENTERING element finishes animating.
  const onEnterDone = (key) => {
    if (key === currentKeyRef.current) lockRef.current = false;
  };

  const choose = (key, value) => {
    if (lockRef.current) return; // ignore clicks during a transition
    lockRef.current = true;
    if (!firedStarted.current) {
      firedStarted.current = true;
      try {
        base44.analytics.track({ eventName: "organization_fit_started" });
      } catch (err) {
        /* ignore */
      }
    }
    setAnswers((a) => ({ ...a, [key]: value }));
    try {
      base44.analytics.track({ eventName: "organization_fit_step_completed", properties: { step: key } });
    } catch (err) {
      /* ignore */
    }
    const next = step + 1;
    setStep(next);
  };

  const toggleGoal = (goal) => {
    if (lockRef.current) return;
    setAnswers(current => {
      const goals = current.upgradeGoal || [];
      return { ...current, upgradeGoal: goals.includes(goal) ? goals.filter(item => item !== goal) : [...goals, goal] };
    });
  };

  const back = () => {
    if (lockRef.current) return;
    lockRef.current = true;
    setError("");
    const prev = Math.max(0, step - 1);
    setStep(prev);
  };

  const startWeeklyPilot = () => {
    setAnswers(current => {
      const goals = current.upgradeGoal || [];
      if (goals.includes(WEEKLY_PILOT.leadGoal)) return current;
      return { ...current, upgradeGoal: [...goals, WEEKLY_PILOT.leadGoal] };
    });
    document.getElementById("fit-questions")?.focus({ preventScroll: true });
    scrollToId("fit-questions");
  };

  const submit = async () => {
    if (submittingRef.current || submittedRef.current) return;
    submittingRef.current = true;
    setSubmitting(true);
    setError("");
    if (!form.fullName.trim() || !form.orgName.trim() || !form.phone.trim() || !form.email.trim()) {
      submittingRef.current = false;
      setSubmitting(false);
      setError("נא למלא את כל השדות.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      submittingRef.current = false;
      setSubmitting(false);
      setError("כתובת האימייל אינה תקינה.");
      return;
    }
    const phoneDigits = form.phone.replace(/\D/g, "");
    if (phoneDigits.length < 9 || phoneDigits.length > 15) {
      submittingRef.current = false;
      setSubmitting(false);
      setError("מספר הטלפון אינו תקין.");
      return;
    }
    if (!form.consent) {
      submittingRef.current = false;
      setSubmitting(false);
      setError("נא לאשר את תיבת ההסכמה.");
      return;
    }
    if (!sessionIdRef.current) sessionIdRef.current = genSessionId();
    const source = readLeadSource();
    const payload = {
      sessionId: sessionIdRef.current,
      orgSize: answers.orgSize,
      welfareState: answers.welfareState,
      upgradeGoal: QUESTIONS[2].options.filter(goal => selectedGoals.includes(goal)).join(" · "),
      fullName: form.fullName.trim(),
      orgName: form.orgName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      consent: true,
      status: "fit_completed",
      utm_source: source.utm_source || "",
      utm_medium: source.utm_medium || "",
      utm_campaign: source.utm_campaign || "",
      utm_content: source.utm_content || "",
      utm_term: source.utm_term || "",
      referrer_host: source.referrer_host || "",
      is_test: /^QA-BOOMBUY\b/i.test(form.orgName.trim()),
      measurement_consent: false,
      consent_recorded_at: new Date().toISOString(),
      landing_url: source.landing_url || "",
    };
    try {
      const savedLead = await base44.entities.OrganizationFitLead.create(payload);
      if (!savedLead?.id) throw new Error("lead_save_unconfirmed");
    } catch (err) {
      // Save failed: keep the details, surface a clear retry. Do NOT report success,
      // do NOT advance, and keep the same sessionId for a stable retry.
      submittingRef.current = false;
      setSubmitting(false);
      setError("שמירת הפרטים נכשלה. נא לנסות שוב בעוד רגע.");
      return;
    }
    submittedRef.current = true;
    submittingRef.current = false;
    setSubmitting(false);
    setSubmitted(true);
    if (!payload.is_test) {
    try {
      base44.analytics.track({
        eventName: "lead_submitted",
        properties: {
          org_size: payload.orgSize,
          welfare_state: payload.welfareState,
          upgrade_goal: payload.upgradeGoal,
        },
      });
    } catch (err) {
      /* ignore */
    }
    try {
      base44.analytics.track({ eventName: "organization_fit_completed" });
    } catch (err) {
      /* ignore */
    }
    }
    // Saving a lead is not a booking or proof of email delivery.
    base44.functions.invoke("notifyNewLead", { sessionId: sessionIdRef.current }).catch(() => undefined);
    try {
      trackLinkedInConversion(LINKEDIN_CONV_LEAD);
    } catch (err) {
      /* ignore */
    }
    window.dispatchEvent(
      new CustomEvent("boom_fit_submitted", { detail: { sessionId: sessionIdRef.current, orgName: payload.orgName, fullName: payload.fullName, email: payload.email, phone: payload.phone } })
    );
    // Move focus to the confirmation, then scroll to the booking/confirmation area.
    window.setTimeout(() => {
      successRef.current?.focus?.();
      scrollToId("book-demo");
    }, 120);
  };

  const progress = Math.min(step + 1, TOTAL_STEPS);

  return (
    <section
      id="organization-fit"
      ref={sectionRef}
      dir="rtl"
      className="bb-section"
      style={{
        background: BG,
        paddingLeft: 20,
        paddingRight: 20,
        fontFamily: "var(--font-heebo), Heebo, Arial, sans-serif",
        scrollMarginTop: 90,
      }}
    >
      <style>{`
        @media (max-width:768px){ #organization-fit{ scroll-margin-top:72px; padding-left:16px !important; padding-right:16px !important; } }
        .of-pilot{ scroll-margin-top:94px; margin:1.6rem auto; max-width:38rem; padding:clamp(1.1rem,4vw,2rem); border:1px solid #e4d8ed; border-radius:1.1rem; background:#faf6fc; color:#241a32; }
        .of-pilot h3{ margin:0; font-size:clamp(1.23rem,2.5vw,1.72rem); font-weight:800; }
        .of-pilot p{ margin:.6rem auto 1rem; max-width:42ch; line-height:1.65; }
        .of-pilot-cta{ min-height:45px; padding:.55rem 1.1rem; color:#fff; background:#5a2784; border:0; border-radius:999px; font-weight:750; cursor:pointer; }
        .of-pilot-cta:hover{ background:#492268; }
        .of-pilot-cta:focus-visible{ outline:2px solid #5a2784; outline-offset:4px; }
        .of-option:hover{ border-color:rgba(244,122,90,0.6) !important; transform:translateY(-2px); box-shadow:0 10px 26px rgba(244,122,90,0.12); }
        .of-option:active{ transform:scale(0.97); }
        .of-option:focus-visible{ outline:3px solid rgba(244,122,90,0.55); outline-offset:2px; }
        .of-input:focus{ border-color:rgba(244,122,90,0.6); box-shadow:0 0 0 3px rgba(244,122,90,0.12); }
      `}</style>

      <div style={{ maxWidth: 760, margin: "0 auto", textAlign: "center" }}>
        <RevealBlock style={{ color: "#C24A2C", fontWeight: 700, fontSize: 13, letterSpacing: "-0.01em", margin: "0 0 8px" }}>בואו נתאים</RevealBlock>
        <RevealHeading
          as="h2"
          amount={0.5}
          style={{ color: CHARCOAL, fontSize: "clamp(28px,4vw,52px)", fontWeight: 800, lineHeight: 1.12, letterSpacing: "-0.025em", margin: 0 }}
        >
          רוצים לראות איך זה יכול לעבוד אצלכם?
        </RevealHeading>

        <motion.p
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55, ease: EASE, delay: 0.08 }}
          style={{ color: "#3A3C42", fontSize: "clamp(16px,1.4vw,20px)", fontWeight: 400, lineHeight: 1.6, margin: "16px auto 0", maxWidth: 600 }}
        >
          בשיחה קצרה נכיר את הארגון ואת מה שחשוב לכם. אחריה, אם תרצו, נציג לכם את המערכת בהדגמה קצרה: מה העובדים רואים בנייד, איך בוחרים מתנות והטבות ואיך אתם מנהלים את הפעילות.
        </motion.p>

        <p style={{color:"#3A3C42",fontSize:18,lineHeight:1.7,margin:"18px 0"}}>בסוף תוכלו לדבר איתנו או לבקש לתאם הדגמה בזום.<br/><a href="https://boombuy.co.il/gift-examples.html" style={{color:"#17191D",textDecoration:"underline",textUnderlineOffset:5}}>קודם אראה דוגמאות</a></p>
        <aside id="weekly-pilot" className="of-pilot" aria-labelledby="weekly-pilot-title">
          <h3 id="weekly-pilot-title">{WEEKLY_PILOT.title}</h3>
          <p>{WEEKLY_PILOT.body}</p>
          {!submitted && (
            <button type="button" onClick={startWeeklyPilot} className="of-pilot-cta">{WEEKLY_PILOT.cta} <span aria-hidden="true">←</span></button>
          )}
        </aside>
        {!submitted && (
          <div style={{ maxWidth: 360, margin: "30px auto 0", height: 6, borderRadius: 999, background: "rgba(19,21,25,0.10)", overflow: "hidden" }}>
            <motion.div
              animate={{ width: `${(progress / TOTAL_STEPS) * 100}%` }}
              transition={{ type: "spring", stiffness: 200, damping: 26 }}
              style={{ height: "100%", background: CORAL, borderRadius: 999 }}
            />
          </div>
        )}

        <div id="fit-questions" tabIndex={-1} style={{ marginTop: 34, scrollMarginTop: 94 }}>
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: qDur, ease: EASE }}
                onAnimationComplete={() => onEnterDone("success")}
                style={{ maxWidth: 480, margin: "0 auto" }}
              >
                <h3
                  ref={successRef}
                  tabIndex={-1}
                  style={{ color: CHARCOAL, fontSize: "clamp(22px,2.6vw,30px)", fontWeight: 700, lineHeight: 1.2, letterSpacing: "-0.02em", margin: "0 0 10px", textAlign: "center", outline: "none" }}
                >
                  הפרטים התקבלו.
                </h3>
                <p style={{ color: "#6E7177", fontSize: 16, margin: 0, textAlign: "center" }}>
                  {selectedGoals.includes(WEEKLY_PILOT.leadGoal) ? "נחזור אליכם לתיאום חודש ההתנסות." : "נחזור אליכם לתיאום הדגמה או שיחת היכרות."}
                </p>
              </motion.div>
            ) : isQuestion ? (
              <motion.div
                key={`q-${step}`}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: qDur, ease: EASE }}
                onAnimationComplete={() => onEnterDone(`q-${step}`)}
              >
                <h3 style={{ color: CHARCOAL, fontSize: "clamp(22px,2.6vw,30px)", fontWeight: 700, lineHeight: 1.2, letterSpacing: "-0.02em", margin: "0 0 22px" }}>
                  {QUESTIONS[step].prompt}
                </h3>
                {choosingGoals && <p style={{ color: "#54565D", margin: "-10px 0 16px" }}>אפשר לבחור יותר ממטרה אחת</p>}
                <div role="group" aria-label={QUESTIONS[step].prompt} style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 480, margin: "0 auto" }}>
                  {QUESTIONS[step].options.map((opt) => {
                    const selected = choosingGoals ? selectedGoals.includes(opt) : answers[QUESTIONS[step].key] === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        className="of-option"
                        onClick={() => choosingGoals ? toggleGoal(opt) : choose(QUESTIONS[step].key, opt)}
                        aria-pressed={selected}
                        style={{
                          background: WHITE,
                          border: selected ? "1.5px solid rgba(244,122,90,0.7)" : "1px solid rgba(19,21,25,0.12)",
                          borderRadius: 16,
                          padding: "0 20px",
                          fontFamily: "inherit",
                          fontSize: 16,
                          fontWeight: 600,
                          color: CHARCOAL,
                          cursor: "pointer",
                          height: 52,
                          textAlign: "right",
                          transition: "transform .18s ease, border-color .18s ease, box-shadow .18s ease",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "flex-start",
                          gap: 10,
                        }}
                      >
                        <span aria-hidden="true" style={choosingGoals ? {
                          display: "inline-grid", placeItems: "center", width: 21, height: 21,
                          border: "1.5px solid " + (selected ? CHARCOAL : "#8A878B"), borderRadius: 5,
                          color: WHITE, background: selected ? CHARCOAL : WHITE, flex: "0 0 auto",
                        } : { width: 8, height: 8, borderRadius: "50%", background: CORAL, flex: "0 0 auto" }}>
                          {choosingGoals && selected && "✓"}
                        </span>
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {choosingGoals && <button
                  type="button" disabled={selectedGoals.length === 0}
                  onClick={() => choose("upgradeGoal", selectedGoals)}
                  style={{ display: "block", margin: "16px auto 0", minHeight: 46, padding: "8px 20px", border: 0, borderRadius: 999,
                    background: CHARCOAL, color: WHITE, fontFamily: "inherit", fontWeight: 750,
                    opacity: selectedGoals.length ? 1 : .46, cursor: selectedGoals.length ? "pointer" : "default" }}
                >המשך לפרטים ←</button>}
                {step > 0 && (
                  <button type="button" onClick={back} style={{ marginTop: 18, background: "none", border: "none", color: "#6E7177", fontFamily: "inherit", fontSize: 15, cursor: "pointer", textDecoration: "underline" }}>
                    חזרה לשאלה הקודמת
                  </button>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: qDur, ease: EASE }}
                onAnimationComplete={() => onEnterDone("form")}
                className="of-form-safe"
                style={{ maxWidth: 480, margin: "0 auto", textAlign: "right" }}
              >
                <h3 style={{ color: CHARCOAL, fontSize: "clamp(22px,2.6vw,30px)", fontWeight: 700, lineHeight: 1.2, letterSpacing: "-0.02em", margin: "0 0 6px", textAlign: "center" }}>
                  {selectedGoals.includes(WEEKLY_PILOT.leadGoal) ? "כמה פרטים ונתאם את הפיילוט" : "כמה פרטים ונתאם שיחה"}
                </h3>
                <p style={{ color: "#6E7177", fontSize: 16, margin: "0 0 22px", textAlign: "center" }}>
                  {selectedGoals.includes(WEEKLY_PILOT.leadGoal) ? "נחזור אליכם לבחור את קבוצת העובדים ואת ההטבה הראשונה." : "נחזור אליכם לתאם שיחה או הדגמה קצרה בזום."}
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <div>
                    <label htmlFor="of-fullname" style={labelStyle}>שם מלא</label>
                    <input id="of-fullname" name="fullName" autoComplete="name" className="of-input" style={inputStyle} placeholder="שם מלא" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
                  </div>
                  <div>
                    <label htmlFor="of-orgname" style={labelStyle}>שם הארגון</label>
                    <input id="of-orgname" name="organization" autoComplete="organization" className="of-input" style={inputStyle} placeholder="שם הארגון" value={form.orgName} onChange={(e) => setForm({ ...form, orgName: e.target.value })} />
                  </div>
                  <div>
                    <label htmlFor="of-phone" style={labelStyle}>טלפון</label>
                    <input id="of-phone" name="phone" type="tel" autoComplete="tel" dir="ltr" style={{ ...inputStyle, textAlign: "right" }} placeholder="טלפון" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  </div>
                  <div>
                    <label htmlFor="of-email" style={labelStyle}>אימייל</label>
                    <input id="of-email" name="email" type="email" autoComplete="email" dir="ltr" style={{ ...inputStyle, textAlign: "right" }} placeholder="אימייל" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  </div>

                  <label style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 15, color: "#3A3C42", cursor: "pointer", lineHeight: 1.5, marginTop: 4 }}>
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                      style={{ width: 20, height: 20, marginTop: 2, accentColor: CORAL, flex: "0 0 auto" }}
                    />
                    <span>אני מאשר/ת ל-boombuy ליצור איתי קשר לשיחת היכרות ולתיאום הדגמה אם ארצה.</span>
                  </label>
                  <a href="/privacy.html" target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", fontSize: 13, color: "#6E7177", textDecoration: "underline", marginTop: 2 }}>מדיניות הפרטיות</a>

                  {error && <p role="alert" style={{ color: "#C0392B", fontSize: 15, margin: "4px 0 0" }}>{error}</p>}

                  <button
                    type="button"
                    className="bb-pulse-btn"
                    onClick={submit}
                    disabled={submitting}
                    style={{
                      background: submitting ? "rgba(19,21,25,0.6)" : CHARCOAL,
                      color: "#fff",
                      border: "none",
                      borderRadius: 999,
                      height: 56,
                      padding: "0 30px",
                      fontFamily: "inherit",
                      fontWeight: 700,
                      fontSize: "clamp(16px,1.1vw,18px)",
                      cursor: submitting ? "wait" : "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 10,
                      boxShadow: "0 10px 28px rgba(23,25,29,0.18)",
                      marginTop: 6,
                    }}
                  >
                    <span className="bb-pulse-dot" style={{ width: 8, height: 8, borderRadius: "50%", background: CORAL, display: "inline-block", flexShrink: 0 }} />
                    {submitting ? "שומר…" : "בואו נדבר ונראה אם זה מתאים"}
                  </button>

                  <button type="button" onClick={back} style={{ background: "none", border: "none", color: "#6E7177", fontFamily: "inherit", fontSize: 15, cursor: "pointer", textDecoration: "underline", marginTop: 4 }}>
                    חזרה לשאלה הקודמת
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}