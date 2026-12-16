const config = {
  "name": "DataDesk",
  "purpose": "Najděte rozdíl mezi objednávkou a expedicí a doložte ho původními řádky.",
  "steps": [
    "Začněte říjnovou ukázkou, nebo načtěte své fiktivní CSV/XLSX exporty. Při importu potvrďte sloupce a výklad data.",
    "Otevřete nález a porovnejte původní hodnoty. Přidejte poznámku, co jste prověřili; tím se zdrojová chyba neopravuje.",
    "Stáhněte Excel report nebo celý případ v JSON. Uložený případ lze znovu otevřít a přepočítat."
  ],
  "tech": [
    "HTML/CSS a JavaScript; stejný pravidlový modul běží v prohlížeči i Node.js.",
    "CSV, místní SheetJS 0.20.3 a omezené workery pro XLSX; částky v haléřích, oddělené měny a zachované originály.",
    "Samostatná analytika Python/SQLite nad uloženým případem. Žádná AI, externí API ani odesílání souborů."
  ],
  "limit": "Poznámky a profily patří tomuto prohlížeči. Nejde o sdílený firemní audit ani automatickou opravu exportu.",
  "repo": "datadesk",
  "firstControl": "#scenario"
};

(() => {
  const header = document.querySelector("header");
  if (!header) return;

  // Návod je společný pro všechny stránky této ukázky, ne pro celé portfolio.
  const key = "portfolio-guide:" + config.repo + ":v1";
  function element(tag, text, className) {
    const item = document.createElement(tag);
    if (text) item.textContent = text;
    if (className) item.className = className;
    return item;
  }
  function button(id, text, className) {
    const item = element("button", text, className);
    item.type = "button";
    item.id = id;
    return item;
  }

  header.classList.add("has-guide");
  const links = element("div", "", "guide-links");
  links.setAttribute("role", "group");
  links.setAttribute("aria-label", "Nápověda aplikace");
  const usage = button("guide-use", "Jak aplikaci používat");
  const technical = button("guide-tech", "Technické informace");
  for (const link of [usage, technical]) {
    link.setAttribute("aria-haspopup", "dialog");
    link.setAttribute("aria-controls", "guide-dialog");
    links.append(link);
  }
  header.append(links);

  const dialog = element("dialog", "", "guide-dialog");
  dialog.id = "guide-dialog";
  dialog.setAttribute("aria-labelledby", "guide-title");
  const head = element("div", "", "guide-head");
  const title = element("h2");
  title.id = "guide-title";
  const close = button("guide-close", "×", "guide-close");
  close.setAttribute("aria-label", "Zavřít nápovědu");
  head.append(title, close);
  const tabs = element("div", "", "guide-tabs");
  const useTab = button("guide-steps", "Používání");
  const techTab = button("guide-design", "Technické řešení");
  tabs.append(useTab, techTab);

  const body = element("div", "", "guide-content");
  const foot = element("div", "", "guide-foot");
  const github = element("a", "Úplný popis na GitHubu");
  github.href = "https://github.com/OmegaCatt/" + config.repo + "#readme";
  github.target = "_blank";
  github.rel = "noopener noreferrer";
  const start = button("guide-start", "Začít používat", "guide-start");
  foot.append(github, start);
  dialog.append(head, tabs, body, foot);
  document.body.append(dialog);

  let opener;
  function render(isUse) {
    title.textContent = (isUse ? "Jak používat " : "Technické informace · ") + config.name;
    useTab.setAttribute("aria-pressed", String(isUse));
    techTab.setAttribute("aria-pressed", String(!isUse));
    const list = element(isUse ? "ol" : "ul");
    for (const text of isUse ? config.steps : config.tech) list.append(element("li", text));
    body.replaceChildren(element("p", config.purpose, "guide-purpose"), list,
      element("p", config.limit, "guide-limit"));
    dialog.scrollTop = 0;
  }
  function open(isUse, trigger) {
    opener = trigger;
    render(isUse);
    dialog.showModal();
    start.focus({preventScroll: true});
  }
  function acknowledge() {
    // I se zakázaným úložištěm musí jít okno zavřít.
    try { localStorage.setItem(key, "seen"); } catch {}
  }
  function dismiss() {
    acknowledge();
    dialog.close();
  }
  usage.onclick = () => open(true, usage);
  technical.onclick = () => open(false, technical);
  useTab.onclick = () => render(true);
  techTab.onclick = () => render(false);
  close.onclick = start.onclick = dismiss;
  dialog.addEventListener("cancel", acknowledge);
  dialog.addEventListener("close", () => {
    acknowledge();
    // Událost přijde později. Nebereme fokus novému oknu ani uživateli.
    const active = document.activeElement;
    if (active && active !== document.body && active !== document.documentElement && !dialog.contains(active)) return;
    if (document.querySelector("dialog[open]")) return;
    if (opener?.isConnected) opener.focus();
    else document.querySelector(config.firstControl)?.focus({preventScroll: true});
  });
  dialog.addEventListener("keydown", event => {
    if (event.key !== "Tab") return;
    if (event.shiftKey && document.activeElement === close) {
      event.preventDefault();
      start.focus();
    } else if (!event.shiftKey && document.activeElement === start) {
      event.preventDefault();
      close.focus();
    }
  });

  let seen = false;
  try { seen = localStorage.getItem(key) === "seen"; } catch {}
  if (!seen) open(true);
})();
