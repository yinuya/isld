document.addEventListener("DOMContentLoaded", async () => {
 const $ = id => document.getElementById(id),
  grid = $("dictionaryGrid"),
  count = $("resultCount"),
  empty = $("emptyState"),
  searchInput = $("searchInput");
 let entries = [],
  view = "all";
 const info = { all: ["YOUR DICTIONARY", "Explore the dictionary"], words: ["WORD COLLECTION", "Words"], sentences: ["PHRASES & SENTENCES", "Sentences"], recent: ["LATEST ADDITIONS", "Recently added"], favorites: ["YOUR SAVED ITEMS", "Favorites"] };
 
 function visible() { let a = [...entries]; if (view === "words") a = a.filter(e => e.type === "word"); if (view === "sentences") a = a.filter(e => ["sentence", "phrase"].includes(e.type)); if (view === "recent") a.sort((x, y) => String(y.updatedAt || y.createdAt || "").localeCompare(String(x.updatedAt || x.createdAt || ""))); if (view === "favorites") { const ids = ISLDStorage.getFavorites();
   a = a.filter(e => ids.includes(e.id)) } return ISLDSearch.filter(a, searchInput?.value || "") }
 
 function card(e) { const article = document.createElement("article");
  article.className = "dict-card glass"; const content = document.createElement("div");
  content.className = "card-content"; const h = document.createElement("h3");
  h.className = "card-title";
  h.textContent = e.title || "Untitled entry"; const b = document.createElement("button");
  b.type = "button";
  b.className = "primary-button card-play";
  b.textContent = "▶ Play";
  b.addEventListener("click", () => { ISLDStorage.select(e); try { sessionStorage.setItem("isld_return_url", location.href) } catch (_) {} location.href = "video.html" });
  content.append(h, b);
  article.append(content); return article }
 
 function render() { if (!grid || !count || !empty) return;
  grid.replaceChildren(); if (view === "about") { count.textContent = "";
   $("viewEyebrow").textContent = "ABOUT THIS PROJECT";
   $("viewTitle").textContent = "About ISLD App"; const p = document.createElement("div");
   p.className = "about-panel glass"; const h = document.createElement("h3");
   h.textContent = "Indian Sign Language Dictionary"; const t = document.createElement("p");
   t.textContent = "Find words and phrases and view their linked sign-language videos. Review demonstrations for accuracy before using them as learning references.";
   p.append(h, t);
   grid.append(p);
   empty.classList.add("hidden"); return } const rows = visible();
  rows.forEach(e => grid.append(card(e)));
  count.textContent = `${rows.length} ${rows.length===1?"entry":"entries"}`;
  empty.classList.toggle("hidden", rows.length > 0); const v = info[view] || info.all;
  $("viewEyebrow").textContent = v[0];
  $("viewTitle").textContent = v[1]; const h = empty.querySelector("h3"),
   p = empty.querySelector("p"); if (h) h.textContent = searchInput?.value.trim() ? "No matching entries" : "No entries found"; if (p) p.textContent = searchInput?.value.trim() ? "Try a different word or clear your search." : view === "favorites" ? "Add entries to your favorites from the video page." : "Add dictionary entries from Manage Dictionary." }
 
 function history() { ISLDSearch.renderHistory($("historyList"), q => { searchInput.value = q;
   render();
   $("searchPanel")?.classList.remove("open");
   $("searchPanel")?.setAttribute("aria-hidden", "true");
   $("scrim")?.classList.remove("open") }) }
 entries = await ISLDDatabase.init();
 render();
 history();
 searchInput?.addEventListener("input", render);
 searchInput?.addEventListener("keydown", e => { if (e.key === "Enter") { const q = searchInput.value.trim(); if (q) ISLDStorage.addHistory(q);
   history();
   searchInput.blur() } });
 searchInput?.addEventListener("change", () => { const q = searchInput.value.trim(); if (q) ISLDStorage.addHistory(q);
  history() });
 $("clearSearch")?.addEventListener("click", () => { searchInput.value = "";
  render();
  searchInput.focus() });
 $("clearHistory")?.addEventListener("click", () => { ISLDStorage.set(ISLDStorage.KEYS.history, []);
  history() });
 window.addEventListener("isld:view", e => { view = e.detail || "all";
  render();
  window.scrollTo({ top: grid.getBoundingClientRect().top + scrollY - 100, behavior: "smooth" }) });
 window.addEventListener("pageshow", render);
 window.addEventListener("storage", e => { if (e.key === ISLDStorage.KEYS.favorites) render() });
});