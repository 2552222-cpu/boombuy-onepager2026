import { PROGRAM_DETAILS } from "../employees/programDetails.js";
// Visible static HTML for ALL visitors, replaced (not duplicated) by React's root.
// This is a build-time fallback, not SSR or a solution to the host's route/status handling.
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));

export default function staticHome({ copy, faq, testimonials, contact, video, organization }) {
  const e = escapeHtml;
  const link = (url, text) => `<a class="underline underline-offset-4" href="${e(url)}">${e(text)}</a>`;
  const section = (id, title, body) => `<section id="${id}" class="py-8"><h2 class="mb-5 text-3xl font-bold">${e(title)}</h2>${body}</section>`;
  return `<header class="mx-auto max-w-7xl px-4 py-4"><img src="${e(organization.logo)}" alt="boombuy" width="360" height="120" class="h-12 w-auto object-contain" /></header>
    <main id="main-content" class="mx-auto max-w-5xl px-4 pb-10 text-foreground">
      <section class="py-8"><h1 class="text-4xl font-extrabold">${e(copy.HOME_HEADING)}</h1><p class="mt-5 text-lg leading-relaxed">${e(copy.HERO_EXPLANATION)}</p><a href="#benefits">ככה זה נראה לעובדים</a></section>
      <section id="catalog-worlds" class="py-8"><h2 class="text-3xl font-bold">מה מחכה לעובדים במועדון?</h2><ul><li><a href="/catalog/fashion.html">אופנה</a></li><li><a href="/catalog/electronics.html">חשמל ואלקטרוניקה</a></li><li><a href="/catalog/groceries.html">סופר</a></li></ul></section>
      <section id="benefits" class="py-8"><h2 class="text-3xl font-bold">הטבות מהתקופה האחרונה</h2><figure class="mt-4 max-w-lg"><img src="/images/boombuy-hoka-catalog.webp" alt="נעל ריצה שחורה של HOKA, תמונה מתוך הקטלוג" width="760" height="994" class="aspect-[2.12] w-full object-cover" /><figcaption>מבחר נעלי HOKA, <bdi dir="ltr">₪&nbsp;499</bdi> בפרסום המקורי. המחיר אינו הצעה בתוקף.</figcaption></figure><p class="mt-5">${link("https://boombuy.co.il/gift-examples.html", "דוגמאות נוספות להטבות")}</p></section>
      ${section("platform-explanation", "מה העובדים מקבלים ומה נשאר בידיים שלכם", `<p>${e(copy.OPERATING_MODEL)} המועדון פועל לצד פעילות הרווחה הקיימת בארגון.</p>`)}
      <p class="my-6">${link("https://boombuy.co.il/WelfareBudgetGuide.html", "התקציב נשאר. מה אפשר לתת לעובדים מעבר למתנות החג? למדריך המלא")}</p>
      ${section("offer-paths", "למי זה מתאים?", `<p>${e(copy.TARGET_AUDIENCE)}</p>`)}
      ${section("operation-steps", "איך מתחילים?", `<ol class="list-inside list-decimal space-y-3">${copy.START_STEPS.map((step) => `<li>${e(step.title)} ${e(step.text)}</li>`).join("")}</ol>`)}
      ${section("testimonials", "מה מספרים הלקוחות שלנו?", testimonials.map((item) => `<figure class="my-6"><blockquote><p>״${e(item.text)}״</p></blockquote><figcaption>${e(item.name)}, ${e(item.role)}</figcaption></figure>`).join(""))}
      ${section("experience-film", "חוויות לעובדים לאורך השנה", `<p class="mb-4">${e(copy.VIDEO_EXPLANATION)}</p><video controls muted playsinline preload="none" width="1600" height="900" class="h-auto w-full" src="${e(video.src)}" aria-label="סרטון דוגמאות לחוויות לעובדים ללא קול"></video>`)}
      ${section("about-contact", "מי עומד מאחורי המועדון?", `<p>${e(copy.ABOUT_TEXT)}</p><p class="mt-5 flex flex-wrap gap-5">${link(contact.companyUrl, "אתר החברה: boombuy.co.il")}${link("mailto:" + contact.email, contact.email)}</p>`)}
      ${PROGRAM_DETAILS.map((item, index) => section(["club-costs", "holiday-gifts", "birthday-gifts"][index], item.title, `<p>${e(item.text)}</p>${(item.questions || []).map(qa => `<details class="my-4"><summary>${e(qa.q)}</summary><p>${e(qa.a)}</p></details>`).join("")}`)).join("")}
      ${section("faq", "שאלות נפוצות", faq.map((item) => `<section class="my-5"><h3 class="text-xl font-bold">${e(item.q)}</h3><p class="mt-2 leading-relaxed">${e(item.a)}${(item.links || []).map((l) => " " + link(l.href, l.text)).join("")}</p></section>`).join(""))}
    </main><footer class="mx-auto flex max-w-5xl flex-wrap gap-6 px-4 py-8">${link("/privacy.html", "מדיניות פרטיות")}${link("/accessibility.html", "הצהרת נגישות")}</footer>`;
}