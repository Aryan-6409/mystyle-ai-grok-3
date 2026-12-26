async function renderSaved() {
  const grid = document.getElementById("savedGrid");
  const count = document.getElementById("savedCount");
  const msg = document.getElementById("savedMessage");
  const outfits = await S.getOutfits();

  if (count) count.textContent = outfits.length + " Saved Look" + (outfits.length !== 1 ? "s" : "");

  if (!outfits.length) {
    if (grid) grid.innerHTML = "";
    if (msg) msg.textContent = "No looks saved yet. Create one in Outfit Studio.";
    return;
  }
  if (msg) msg.textContent = "";
  grid.innerHTML = outfits.sort((a,b) => b.at - a.at).map(o => {
    const imgs = Object.values(o.pieces || {}).filter(Boolean).slice(0, 4);
    return `<div class="item">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:2px;aspect-ratio:1;background:var(--bg2)">
        ${imgs.map(p => `<img src="${p.image}" style="width:100%;height:100%;object-fit:cover">`).join("")}
      </div>
      <div class="info"><div class="name">${o.name}</div><div class="meta">${fmtDate(o.at)}</div></div>
      <div class="acts"><button class="ib" onclick="delLook('${o.id}')">✕</button></div>
    </div>`;
  }).join("");
}

async function delLook(id) {
  if (!confirm("Delete this look?")) return;
  await S.delOutfit(id);
  toast("Deleted", "ok");
  renderSaved();
}

document.addEventListener("DOMContentLoaded", renderSaved);
