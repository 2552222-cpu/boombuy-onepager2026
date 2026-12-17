import React from "react";

const site = "https://boombuyonepage.com";
const media = "https://boombuy-organizations-final-review.super-stork-9505.chatgpt.site/assets/culture";
const tour = "/organizations-tour.html";

export default function OrganizationsTourFeature({ corporate = false }) {
  const href = corporate ? site + tour : tour;
  return (
    <section id="organizations-tour" className="bb-tour-feature" dir="rtl" aria-labelledby="bb-tour-title">
      <link rel="stylesheet" href="/organizations-tour-feature.css" />
      <div className="bb-tour-feature__panel">
        <div className="bb-tour-feature__copy">
          <p className="bb-tour-feature__eyebrow">
            <img src={media + "/tour-guide-avatar.webp"} width="44" height="44" alt="" loading="lazy" />
            סיור מודרך למנהלות ומנהלי רווחה
          </p>
          <h2 id="bb-tour-title">מה העובדים שלכם<br />יכולים לקבל כל השנה?</h2>
          <p>היכנסו לסיור קצר במועדון עובדים במיתוג הארגון. תראו מה מגיע לנייד, איך בוחרים מתנות ושוברים ומה boombuy מטפלת עבורכם.</p>
          <div className="bb-tour-feature__actions">
            <a className="bb-tour-feature__primary" href={href}>להתחיל את הסיור <span aria-hidden="true">←</span></a>
            <a className="bb-tour-feature__textlink" href={href + "#culture"}>לתרבות ולהופעות</a>
          </div>
        </div>
        <a className="bb-tour-feature__image" href={href + "#culture"} aria-label="דוגמאות לתרבות ולהופעות במועדון">
          <img src={media + "/culture-tony-robbins.jpg"} alt="" loading="lazy" width="1200" height="675" />
          <span>תרבות, הופעות וסדנאות</span>
        </a>
      </div>
      <ul className="bb-tour-feature__highlights" aria-label="מה רואים בסיור">
        <li><strong>הטבות בשגרה</strong><span>סופר, אופנה, נופש ותוכן לאורך השנה</span></li>
        <li><strong>יותר בחירה במתנות</strong><span>העובדים משלבים מתנות ושוברים בארנק</span></li>
        <li><strong>הטיפול אצלנו</strong><span>מהקצאה ועד למימוש, משלוח ושירות</span></li>
      </ul>
    </section>
  );
}
