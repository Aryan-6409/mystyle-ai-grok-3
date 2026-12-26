const skinEl = document.getElementById("skinTone");
const hairEl = document.getElementById("hairStyle");
const colorEl = document.getElementById("outfitColor");

function updateAvatar() {
  const head = document.querySelector(".avatar-head");
  const hair = document.querySelector(".avatar-hair");
  const body = document.querySelector(".avatar-body");
  if (head && skinEl) head.style.background = skinEl.value;
  if (body && colorEl) body.style.background = colorEl.value;
  if (hair && hairEl) {
    hair.style.height = hairEl.value === "long" ? "70px" : hairEl.value === "curly" ? "50px" : "42px";
    hair.style.borderRadius = hairEl.value === "curly" ? "50%" : "50% 50% 20% 20%";
  }
}

skinEl?.addEventListener("change", updateAvatar);
hairEl?.addEventListener("change", updateAvatar);
colorEl?.addEventListener("change", updateAvatar);

document.getElementById("personalPhoto")?.addEventListener("change", e => {
  const f = e.target.files[0];
  if (!f) return;
  const img = document.getElementById("personalPhotoPreview");
  const ph = document.getElementById("photoPlaceholder");
  if (img) { img.src = URL.createObjectURL(f); img.hidden = false; }
  if (ph) ph.style.display = "none";
});

document.getElementById("saveModel")?.addEventListener("click", async () => {
  const file = document.getElementById("personalPhoto")?.files[0];
  const data = {
    skin: skinEl?.value,
    hair: hairEl?.value,
    color: colorEl?.value,
    at: Date.now()
  };
  if (file) data.photo = await fileURL(file);
  localStorage.setItem("mystyle_model", JSON.stringify(data));
  const msg = document.getElementById("modelMessage");
  if (msg) msg.textContent = "Model saved locally.";
  toast("Model saved", "ok");
});

document.addEventListener("DOMContentLoaded", () => {
  try {
    const saved = JSON.parse(localStorage.getItem("mystyle_model") || "{}");
    if (saved.skin && skinEl) skinEl.value = saved.skin;
    if (saved.hair && hairEl) hairEl.value = saved.hair;
    if (saved.color && colorEl) colorEl.value = saved.color;
    if (saved.photo) {
      const img = document.getElementById("personalPhotoPreview");
      const ph = document.getElementById("photoPlaceholder");
      if (img) { img.src = saved.photo; img.hidden = false; }
      if (ph) ph.style.display = "none";
    }
    updateAvatar();
  } catch {}
});
