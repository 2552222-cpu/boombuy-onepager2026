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
      <section class="py-8"><h1 class="text-4xl font-extrabold">${e(copy.HOME_HEADING)}</h1><p class="mt-5 text-lg leading-relaxed">${e(copy.PRODUCT_EXPLANATION)}</p></section>
      ${section("organizations-tour", "סיור במועדון הטבות לעובדים", `<p>ראו איך עובד מועדון במיתוג הארגון, מה מגיע לנייד, ואיך בוחרים מתנות לחג ושוברים. boombuy מטפלת בהקמה, בהקצאה, במימוש ובשירות לעובדים.</p><p class="mt-4">${link("/organizations-tour.html", "לסיור במועדון הטבות לעובדים")}</p>`)}
      ${section("platform-explanation", "תשתית אחת, הפעלה לאורך השנה", `<p>${e(copy.OPERATING_MODEL)} המועדון פועל לצד פעילות הרווחה הקיימת בארגון.</p>`)}
      <p class="my-6">${link("https://boombuy.co.il/WelfareBudgetGuide.html", "התקציב נשאר. מה אפשר לתת לעובדים מעבר למתנות החג? למדריך המלא")}</p>
      ${section("offer-paths", "למי זה מתאים?", `<p>${e(copy.TARGET_AUDIENCE)}</p>`)}
      ${section("operation-steps", "איך מתחילים?", `<ol class="list-inside list-decimal space-y-3">${copy.START_STEPS.map((step) => `<li>${e(step.title)} ${e(step.text)}</li>`).join("")}</ol>`)}
      ${section("testimonials", "מה אומרים מי שכבר שדרגו?", testimonials.map((item) => `<figure class="my-6"><blockquote><p>״${e(item.text)}״</p></blockquote><figcaption>${e(item.name)}, ${e(item.role)}</figcaption></figure>`).join(""))}
      ${section("experience-film", "חוויות לעובדים לאורך השנה", `<p class="mb-4">${e(copy.VIDEO_EXPLANATION)}</p><video controls muted playsinline preload="none" width="1600" height="900" class="h-auto w-full" src="${e(video.src)}" aria-label="סרטון דוגמאות לחוויות לעובדים ללא קול"></video>`)}
      ${section("about-contact", "מי עומד מאחורי המועדון?", `<p>${e(copy.ABOUT_TEXT)}</p><p class="mt-5 flex flex-wrap gap-5">${link(contact.companyUrl, "אתר החברה: boombuy.co.il")} <span aria-hidden="true">·</span> ${link("tel:" + contact.telephone, contact.phone)} <span aria-hidden="true">·</span> ${link("mailto:" + contact.email, contact.email)}</p>`)}
      ${PROGRAM_DETAILS.map((item, index) => section(["plus-plan", "premium-plan", "club-costs", "holiday-gifts", "birthday-gifts"][index], item.title, `<p>${e(item.text)}</p>${(item.links || []).map(({ href, label }) => `<p class="my-4">${link(href, label)}</p>`).join("")}${(item.questions || []).map(qa => `<details class="my-4"><summary>${e(qa.q)}</summary><p>${e(qa.a)}</p></details>`).join("")}`)).join("")}
      ${section("faq", "שאלות נפוצות", faq.map((item) => `<details class="my-3 border-b pb-3"><summary class="cursor-pointer font-bold">${e(item.q)}</summary><p class="mt-2 leading-relaxed">${e(item.a)}${(item.links || []).map((l) => " " + link(l.href, l.text)).join("")}</p></details>`).join(""))}
      ${section("weekly-pilot", copy.WEEKLY_PILOT.title, `<p>${e(copy.WEEKLY_PILOT.intro)}</p><p>${link("/?pilot=1#pilot-request",copy.WEEKLY_PILOT.cta)}</p><ol>${copy.WEEKLY_PILOT.steps.map(([title,description])=>"<li><strong>"+e(title)+"</strong> "+e(description)+"</li>").join("")}</ol><p><strong>${e(copy.WEEKLY_PILOT.exampleTitle)}</strong> ${e(copy.WEEKLY_PILOT.exampleBody)} ${link(copy.WEEKLY_PILOT.image,copy.WEEKLY_PILOT.link)}</p>`)}
      ${section("organization-fit", "רוצים לראות איך זה יכול לעבוד אצלכם?", `<p>בשיחה קצרה נכיר את הארגון ואת מה שחשוב לכם. אחריה, אם תרצו, נציג לכם את המערכת בהדגמה קצרה: מה העובדים רואים בנייד, איך בוחרים מתנות והטבות ואיך אתם מנהלים את הפעילות.</p><p class="my-4">בסוף תוכלו לדבר איתנו או לבקש לתאם הדגמה בזום.</p><p>${link("tel:" + contact.telephone, "בואו נדבר ונראה אם זה מתאים")}</p><p class="my-4">${link("https://boombuy.co.il/gift-examples.html", "קודם אראה דוגמאות")}</p>`)}
    </main><footer class="mx-auto flex max-w-5xl flex-wrap gap-6 px-4 py-8">${link("/privacy.html", "מדיניות פרטיות")}${link("/accessibility.html", "הצהרת נגישות")}${link("/organizations-tour.html", "סיור במועדון")}${link("https://boombuy.co.il/functions/partnerPresentation", "כניסה לפרטנרים")}</footer>`;
}