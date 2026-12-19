
import React from "react";
import "./weeklyPilot.css";

export default function WeeklyPilot({ content, requestHref, tourHref }) {
  return (
    <section id="weekly-pilot" className="weekly-pilot" dir="rtl" aria-labelledby="weekly-pilot-title">
      <div className="weekly-pilot__copy">
        <h2 id="weekly-pilot-title">{content.title}</h2>
        <p className="weekly-pilot__intro">{content.intro}</p>
        <div className="weekly-pilot__actions">
          <a className="weekly-pilot__start" href={requestHref}>{content.cta} <span aria-hidden="true">←</span></a>
          <a className="weekly-pilot__link" href={tourHref}>למי שרוצה לראות קודם את המצגת</a>
        </div>
        <ol className="weekly-pilot__steps" aria-label="איך עובד הפיילוט">
          {content.steps.map(([label, description]) => (
            <li key={label}><strong>{label}</strong><span>{description}</span></li>
          ))}
        </ol>
      </div>
      <figure className="weekly-pilot__example">
        <figcaption>
          <h3>{content.exampleTitle}</h3>
          <p>{content.exampleBody}</p>
        </figcaption>
        <a className="weekly-pilot__image" href={content.image} target="_blank" rel="noopener" aria-label={content.link}>
          <img width="432" height="557" src={content.image} alt={content.alt} loading="lazy" decoding="async" />
        </a>
        <small>{content.note}</small>
      </figure>
    </section>
  );
}
