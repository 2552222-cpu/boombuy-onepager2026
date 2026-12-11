import React, { useEffect, useState } from "react";
import { scrollToId } from "./uiHelpers";

const GROUPS = [
  ["shopping","קניות לבית","הטבות בקניות לבית ובמוצרי יום־יום."],
  ["culture","בילויים","כרטיסים להופעות, הצגות ופעילויות לכל המשפחה."],
  ["travel","חופשות","דוגמאות לחופשות ולבילוי זוגי בארץ."],
];

export default function ClubPreview() {
  const [org, setOrg] = useState("");
  const [headcount, setHeadcount] = useState("");
  const [logo, setLogo] = useState(null);
  const [fileError, setFileError] = useState("");
  const [active, setActive] = useState(GROUPS[0][0]);
  const [logoUrl, setLogoUrl] = useState("");
  const selected = GROUPS.find(([id]) => id === active);
  useEffect(() => {
    if (!logo) { setLogoUrl(""); return; }
    const url=URL.createObjectURL(logo);
    setLogoUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [logo]);
  function onLogo(event) {
    const file=event.target.files?.[0];
    if (!file) return;
    if (!["image/png","image/jpeg","image/webp"].includes(file.type) || file.size > 3 * 1024 * 1024) {
      setFileError("אפשר לבחור קובץ PNG, JPG או WebP עד 3 מ״ב.");
      event.target.value="";
      return;
    }
    setFileError("");
    setLogo(file);
  }
  return (
    <section id="club-preview" dir="rtl" aria-labelledby="club-preview-heading" className="bb-club-preview" style={{scrollMarginTop:108}}>
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-8 sm:py-16">
        <h2 id="club-preview-heading" className="text-[clamp(1.5rem,4vw,2.3rem)] font-bold leading-tight text-[#17191D]">איך המועדון ייראה אצלכם?</h2>
        <p className="mt-3 max-w-xl leading-relaxed text-[#414956]">הכניסו שם ומספר עובדים, ואם תרצו בחרו לוגו. התצוגה מתעדכנת מיד. לא צריך להשאיר פרטי קשר.</p>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-5">
            <label className="block font-semibold">שם הארגון
              <input className="mt-1 block min-h-11 w-full rounded-xl border border-slate-400 px-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#752CB9]" value={org} maxLength={55} onChange={(e)=>setOrg(e.target.value)} placeholder="למשל: שם הארגון שלכם" />
            </label>
            <label className="block font-semibold">מספר עובדים
              <input className="mt-1 block min-h-11 w-full rounded-xl border border-slate-400 px-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#752CB9]" value={headcount} inputMode="numeric" pattern="[0-9]*" maxLength={7} onChange={(e)=>setHeadcount(e.target.value.replace(/[^0-9]/g,""))} placeholder="למשל 350" />
            </label>
            <label className="block font-semibold">לוגו הארגון <span className="font-normal">(לא חובה)</span>
              <input className="mt-1 block min-h-11 w-full text-sm" type="file" accept="image/png,image/jpeg,image/webp" onChange={onLogo} aria-describedby="bb-preview-logo-note" />
            </label>
            <p id="bb-preview-logo-note" className="text-sm text-slate-700">הלוגו נשאר בדפדפן. הוא לא נשלח ולא נשמר.</p>
            {fileError && <p role="alert" className="text-sm text-red-800">{fileError}</p>}
            {logo && <button type="button" className="min-h-11 underline underline-offset-4" onClick={()=>{setLogo(null);setFileError("");}}>הסרת הלוגו מהתצוגה</button>}
          </div>
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
            <div className="bg-[#17191D] px-5 py-5 text-white">
              <div className="text-xs font-semibold tracking-wide">תצוגת דוגמה</div>
              {logoUrl && <img className="mt-3 max-h-16 max-w-[150px] rounded bg-white p-1 object-contain" src={logoUrl} alt="לוגו הארגון שבחרתם" />}
              <h3 className="mt-2 break-words text-xl font-bold">מועדון ההטבות של {org.trim() || "הארגון שלכם"}</h3>
              {Number(headcount)>0 && <p className="mt-2 text-sm">ל־{Number(headcount).toLocaleString("he-IL")} עובדים</p>}
            </div>
            <div className="p-5">
              <div className="flex flex-wrap gap-2" aria-label="עולמות הטבות לדוגמה">
                {GROUPS.map(([id,label])=><button key={id} aria-pressed={active===id} type="button" className={"min-h-11 rounded-full border px-3 text-sm font-semibold "+(active===id?"bg-[#752CB9] text-white":"border-slate-400 bg-white")} onClick={()=>setActive(id)}>{label}</button>)}
              </div>
              <p className="mt-4 min-h-12 text-[#283546]" aria-live="polite">{selected[2]}</p>
              <p className="text-xs leading-relaxed text-slate-600">דוגמאות להמחשה בלבד. ההטבות בפועל נבחרות עם הארגון.</p>
            </div>
          </div>
        </div>
        <button type="button" className="mt-5 min-h-11 rounded-full border border-[#752CB9] px-4 font-semibold text-[#55208C]" onClick={()=>scrollToId("organization-fit")}>מתאים לכם? דברו איתנו</button>
      </div>
    </section>
  );
}
