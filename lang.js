/* Language switch, shared by all pages.
   English is in the HTML itself; each page passes its Dutch texts here. */
const NL_MENU = { m1: "Doneer", m2: "Ons plan", m3: "Bedankt", f1: "Bedankt voor je hulp." };

function languages(NL, onChange) {
  const dutch = { ...NL_MENU, ...NL };
  const texts = [...document.querySelectorAll("[data-t]")];
  const english = Object.fromEntries(texts.map(e => [e.dataset.t, e.innerHTML]));
  const buttons = document.querySelectorAll("[data-lang]");
  const show = lang => {
    document.documentElement.lang = lang;
    for (const e of texts) e.innerHTML = (lang === "nl" ? dutch : english)[e.dataset.t];
    for (const b of buttons) b.setAttribute("aria-pressed", b.dataset.lang === lang);
    if (onChange) onChange(lang);
  };
  for (const b of buttons) b.addEventListener("click", () => {
    show(b.dataset.lang);
    try { localStorage.setItem("lang", b.dataset.lang); } catch {}
  });
  let saved = "en";
  try { if (localStorage.getItem("lang") === "nl") saved = "nl"; } catch {}
  show(saved);
}
