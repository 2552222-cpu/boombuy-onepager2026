import React, { useState } from "react";

const roles = [
  ["השליטה והבקרה אצלכם", "אתם בוחרים אילו הטבות יוצעו, למי ומה לפרסם. המועדון פועל בשם הארגון ובמיתוג שלו"],
  ["ההקמה, התפעול והשירות אצלנו", "בומביי מקימה ומנהלת את המועדון ומטפלת בפניות העובדים"],
  ["לעובדים, הטבות לאורך השנה", "רואים מה זמין להם ובוחרים מה לממש"],
];

export default function PlatformExplanation() {
  const [group,setGroup] = useState("כל העובדים");
  const [approved,setApproved] = useState(false);
  return <section id="platform-explanation" className="bb-section bb-control-section" dir="rtl" aria-labelledby="bb-control-title">
    <p className="bb-control-kicker">מערכת אחת לניהול חוויית העובד</p>
    <h2 id="bb-control-title">מה העובדים מקבלים ומה אתם בוחרים</h2>
    <ul className="bb-control-roles">
      {roles.map(([title,body]) => <li key={title}><h3>{title}</h3><p>{body}</p></li>)}
    </ul>
    <div className="bb-control-demo">
      <h3>דשבורד לדוגמה</h3>
      <label>קבוצת זכאים
        <select value={group} onChange={event => { setGroup(event.target.value); setApproved(false); }}>
          <option>כל העובדים</option><option>עובדי המטה</option><option>עובדי הסניפים</option>
        </select>
      </label>
      <p><strong>תצוגה מקדימה</strong> · שובר לקניות בסופר · {group}</p>
      <div className="bb-control-actions">
        <button type="button" onClick={() => setApproved(value => !value)}>{approved ? "ביטול אישור בדוגמה" : "אישור בדוגמה"}</button>
        <span role="status">{approved ? "אושר בדוגמה" : "ממתין לאישור"}</span>
      </div>
    </div>
  </section>;
}