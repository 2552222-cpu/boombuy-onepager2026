const opener = document.querySelector("[data-open-tour]");
const player = document.querySelector("#guided-tour");
const frame = player.querySelector("iframe");
const heading = player.querySelector("h2");

opener.addEventListener("click", event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (!frame.hasAttribute("src")) frame.src = opener.href;
  player.hidden = false;
  heading.focus({ preventScroll: true });
  player.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
});

player.querySelector(".tour-close").addEventListener("click", () => {
  player.hidden = true;
  frame.removeAttribute("src");
  opener.focus();
});
function openLinkedQuestionGroup() {
  const id = location.hash.slice(1);
  if (!/^(?:more-questions|faq-[a-z-]+|bb-q\d{3})$/.test(id)) return;
  const target = document.getElementById(id);
  if (!target || !target.closest(".tour-faq")) return;
  for (let item = target; item; item = item.parentElement) {
    if (item instanceof HTMLDetailsElement) item.open = true;
  }
}
openLinkedQuestionGroup();
window.addEventListener("hashchange", openLinkedQuestionGroup);

function openLinkedComparison() {
  if (location.hash !== "#tour-comparison" || player.hidden) return;
  player.hidden = true;
  frame.removeAttribute("src");
  const title = document.querySelector("#tour-comparison-title");
  title.focus({ preventScroll: true });
  title.closest("section").scrollIntoView({ behavior: "instant" });
}

window.addEventListener("hashchange", openLinkedComparison);
