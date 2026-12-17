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
  opener.focus();
});
