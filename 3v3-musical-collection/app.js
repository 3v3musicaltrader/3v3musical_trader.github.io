let musicals = [];
const grid = document.querySelector("#catalogue-grid");
const searchInput = document.querySelector("#search");
const categoryFilter = document.querySelector("#category-filter");
const yearFilter = document.querySelector("#year-filter");
const sortSelect = document.querySelector("#sort");
const resultCount = document.querySelector("#result-count");
const emptyState = document.querySelector("#empty-state");
const dialog = document.querySelector("#detail-dialog");

async function init() {
  try {
    const response = await fetch("musicals.json");
    if (!response.ok) throw new Error("Impossibile caricare musicals.json");
    musicals = await response.json();
    populateFilters();
    render();
  } catch (error) {
    grid.innerHTML = `<p class="load-error">Non riesco a caricare il catalogo. Controlla che il file musicals.json sia presente.</p>`;
    console.error(error);
  }
}

function populateFilters() {
  const categories = [...new Set(musicals.map(m => m.category).filter(Boolean))].sort((a,b) => a.localeCompare(b, "it"));
  const years = [...new Set(musicals.map(m => m.year).filter(Boolean))].sort((a,b) => b-a);
  categories.forEach(value => categoryFilter.add(new Option(value, value)));
  years.forEach(value => yearFilter.add(new Option(value, value)));
}

function render() {
  const term = searchInput.value.trim().toLocaleLowerCase("it");
  let list = musicals.filter(m => {
    const haystack = [m.title, m.composer, m.lyricist, m.bookWriter].filter(Boolean).join(" ").toLocaleLowerCase("it");
    return (!term || haystack.includes(term)) &&
      (!categoryFilter.value || m.category === categoryFilter.value) &&
      (!yearFilter.value || String(m.year) === yearFilter.value);
  });
  const sort = sortSelect.value;
  list.sort((a,b) => {
    if (sort === "title-desc") return b.title.localeCompare(a.title, "it");
    if (sort === "year-asc") return (a.year || 0) - (b.year || 0) || a.title.localeCompare(b.title, "it");
    if (sort === "year-desc") return (b.year || 0) - (a.year || 0) || a.title.localeCompare(b.title, "it");
    return a.title.localeCompare(b.title, "it");
  });
  resultCount.textContent = `${list.length} ${list.length === 1 ? "musical" : "musical"}`;
  grid.innerHTML = "";
  list.forEach(m => {
    const card = document.createElement("article");
    card.className = "musical-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Apri la scheda di ${m.title}`);
    const poster = m.poster
      ? `<img src="${escapeAttr(m.poster)}" alt="Locandina di ${escapeAttr(m.title)}" loading="lazy" onerror="this.remove()">`
      : `<div class="poster-placeholder"><span>3V3 MUSICAL ARCHIVE</span><strong>${escapeHtml(m.title)}</strong></div>`;
    card.innerHTML = `<div class="poster">${poster}</div><div class="card-meta"><h3 class="card-title">${escapeHtml(m.title)}</h3><p class="card-subtitle">${escapeHtml(m.composer || "Compositore non indicato")}</p><span class="card-year">${escapeHtml(String(m.year || "ANNO N/D"))} · ${escapeHtml(m.category || "Musical")}</span></div>`;
    card.addEventListener("click", () => openDetails(m));
    card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openDetails(m); } });
    grid.appendChild(card);
  });
  emptyState.hidden = list.length > 0;
  grid.hidden = list.length === 0;
}

function openDetails(m) {
  const facts = [
    ["Anno", m.year], ["Categoria", m.category], ["Compositore", m.composer],
    ["Paroliere", m.lyricist], ["Libretto", m.bookWriter], ["Prima produzione", m.premiere]
  ].filter(([,v]) => v);
  const poster = m.poster ? `<img class="detail-poster" src="${escapeAttr(m.poster)}" alt="Locandina di ${escapeAttr(m.title)}">` : `<div class="detail-poster poster-placeholder"><strong>${escapeHtml(m.title)}</strong></div>`;
  document.querySelector("#dialog-content").innerHTML = `<div class="detail-layout">${poster}<div class="detail-copy"><p class="eyebrow">SCHEDA DEL MUSICAL</p><h2>${escapeHtml(m.title)}</h2><p>${escapeHtml(m.description || "Nessuna descrizione inserita.")}</p><div class="detail-facts">${facts.map(([k,v]) => `<div class="fact"><small>${escapeHtml(k)}</small><span>${escapeHtml(String(v))}</span></div>`).join("")}</div></div></div>`;
  dialog.showModal();
}
function escapeHtml(value) { return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function escapeAttr(value) { return escapeHtml(value); }

[searchInput, categoryFilter, yearFilter, sortSelect].forEach(el => el.addEventListener("input", render));
document.querySelector("#reset-filters").addEventListener("click", () => {
  searchInput.value = ""; categoryFilter.value = ""; yearFilter.value = ""; sortSelect.value = "title-asc"; render();
});
document.querySelector("#dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
init();
