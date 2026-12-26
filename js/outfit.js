let current = { top: null, bottom: null, shoes: null, accessory: null };

async function fillSelects() {
  const clothes = await S.getClothes();
  const groups = { top: [], bottom: [], shoes: [], accessory: [] };
  clothes.forEach(c => { if (groups[c.category]) groups[c.category].push(c); });
  ["top","bottom","shoes","accessory"].forEach(cat => {
    const sel = document.getElementById("sel-" + cat);
    if (!sel) return;
    sel.innerHTML = `<option value="">Choose ${cat}…</option>` +
      groups[cat].map(c => `<option value="${c.id}">${c.name}</option>`).join("");
  });
}

async function onSelect(cat) {
  const id = document.getElementById("sel-" + cat)?.value;
  const clothes = await S.getClothes();
  current[cat] = id ? clothes.find(c => c.id === id) : null;
  renderPreview();
}

function renderPreview() {
  const box = document.getElementById("preview");
  if (!box) return;
  const pieces = Object.values(current).filter(Boolean);
  if (!pieces.length) {
    box.innerHTML = `<div class="preview-empty">Select pieces to build your look</div>`;
    return;
  }
  box.innerHTML = pieces.map(p => `
    <div class="preview-item">
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>${p.category}</p>
    </div>`).join("");
}

document.getElementById("saveBtn")?.addEventListener("click", async () => {
  const name = document.getElementById("oName")?.value.trim() || "Untitled Look";
  if (!current.top && !current.bottom) { toast("Add at least a top or bottom", "err"); return; }
  await S.saveOutfit({ id: uid(), name, pieces: {...current}, at: Date.now() });
  await S.addEvent({ id: uid(), date: new Date().toISOString(), text: `Created "${name}"` });
  toast("Look saved", "ok");
  if (document.getElementById("oName")) document.getElementById("oName").value = "";
  renderSaved();
});

async function renderSaved() {
  const grid = document.getElementById("savedGrid");
  if (!grid) return;
  const outfits = await S.getOutfits();
  if (!outfits.length) {
    grid.innerHTML = `<p class="muted">No outfits saved yet.</p>`;
    return;
  }
  grid.innerHTML = outfits.sort((a,b) => b.at - a.at).map(o => {
    const imgs = Object.values(o.pieces||{}).filter(Boolean).slice(0,4);
    return `<div class="item">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:2px;aspect-ratio:1;background:var(--bg2)">
        ${imgs.map(p => `<img src="${p.image}" style="width:100%;height:100%;object-fit:cover">`).join("")}
      </div>
      <div class="info"><div class="name">${o.name}</div><div class="meta">${fmtDate(o.at)}</div></div>
      <div class="acts"><button class="ib" onclick="delOutfit('${o.id}')">✕</button></div>
    </div>`;
  }).join("");
}

async function delOutfit(id) {
  if (!confirm("Delete this look?")) return;
  await S.delOutfit(id);
  toast("Deleted", "ok");
  renderSaved();
}

["top","bottom","shoes","accessory"].forEach(cat => {
  document.getElementById("sel-" + cat)?.addEventListener("change", () => onSelect(cat));
});

document.addEventListener("DOMContentLoaded", () => { fillSelects(); renderSaved(); });
