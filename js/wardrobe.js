let filter = "all";

async function renderWardrobe() {
  const grid = document.getElementById("grid");
  const empty = document.getElementById("empty");
  const count = document.getElementById("count");
  let items = await S.getClothes();
  if (filter !== "all") items = items.filter(c => c.category === filter);
  if (count) count.textContent = items.length + " piece" + (items.length !== 1 ? "s" : "");

  if (!items.length) {
    grid.innerHTML = "";
    empty?.classList.remove("hidden");
    return;
  }
  empty?.classList.add("hidden");
  grid.innerHTML = items.map(c => `
    <div class="item">
      <img src="${c.image}" alt="${c.name}" loading="lazy">
      <div class="info"><div class="name">${c.name}</div><div class="meta">${c.category}${c.color ? " · " + c.color : ""}</div></div>
      <div class="acts"><button class="ib" onclick="removeCloth('${c.id}')">✕</button></div>
    </div>`).join("");
}

function setFilter(cat) {
  filter = cat;
  document.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c.dataset.cat === cat));
  renderWardrobe();
}

document.getElementById("addForm")?.addEventListener("submit", async e => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const category = document.getElementById("cat").value;
  const color = document.getElementById("color").value.trim();
  const file = document.getElementById("file").files[0];
  if (!name || !category || !file) { toast("Fill all fields", "err"); return; }
  if (file.size > 8e6) { toast("Image under 8 MB", "err"); return; }
  const image = await fileURL(file);
  await S.saveCloth({ id: uid(), name, category, color, image, at: Date.now() });
  await S.addEvent({ id: uid(), date: new Date().toISOString(), text: `Added "${name}"` });
  toast("Added to wardrobe", "ok");
  e.target.reset();
  document.getElementById("prev")?.classList.add("hidden");
  renderWardrobe();
});

document.getElementById("file")?.addEventListener("change", e => {
  const f = e.target.files[0];
  if (!f) return;
  const p = document.getElementById("prev");
  if (p) { p.src = URL.createObjectURL(f); p.classList.remove("hidden"); }
});

async function removeCloth(id) {
  if (!confirm("Remove this piece?")) return;
  await S.delCloth(id);
  toast("Removed", "ok");
  renderWardrobe();
}

document.addEventListener("DOMContentLoaded", renderWardrobe);
