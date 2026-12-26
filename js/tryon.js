const form = document.getElementById("tryonForm");
const pIn = document.getElementById("personImg");
const gIn = document.getElementById("garmentImg");
const pPrev = document.getElementById("personPrev");
const gPrev = document.getElementById("garmentPrev");
const btn = document.getElementById("tryonBtn");
const msg = document.getElementById("tryonMsg");
const resSec = document.getElementById("resultSec");
const resBox = document.getElementById("resultBox");

function showPrev(input, img) {
  const f = input.files[0];
  if (!f) return;
  if (f.size > 1e7) { toast("Image under 10 MB", "err"); input.value = ""; return; }
  img.src = URL.createObjectURL(f);
  img.classList.remove("hidden");
  img.style.display = "block";
}

pIn?.addEventListener("change", () => showPrev(pIn, pPrev));
gIn?.addEventListener("change", () => showPrev(gIn, gPrev));

form?.addEventListener("submit", async e => {
  e.preventDefault();
  if (!pIn.files[0] || !gIn.files[0]) { toast("Upload both photos", "err"); return; }

  const fd = new FormData();
  fd.append("person_image", pIn.files[0]);
  fd.append("garment_image", gIn.files[0]);
  fd.append("description", document.getElementById("gType")?.value || "upper body");

  btn.disabled = true;
  btn.innerHTML = `<span class="spin"></span> Generating…`;
  if (msg) msg.textContent = "Connecting to AI…";
  resSec?.classList.add("hidden");
  if (resBox) resBox.innerHTML = "";

  try {
    const r = await fetch(API + "/tryon", { method: "POST", body: fd });
    if (!r.ok) {
      const err = await r.json().catch(() => ({}));
      throw new Error(err.detail || "Generation failed");
    }
    const blob = await r.blob();
    if (!blob.type.startsWith("image/")) throw new Error("Invalid response");
    const url = URL.createObjectURL(blob);
    if (resBox) {
      const im = document.createElement("img");
      im.src = url;
      im.alt = "AI try-on result";
      resBox.appendChild(im);
    }
    resSec?.classList.remove("hidden");
    if (msg) msg.textContent = "Ready";
    toast("Try-on complete", "ok");

    const reader = new FileReader();
    reader.onload = async () => {
      await S.saveTryon({ id: uid(), image: reader.result, at: Date.now() });
    };
    reader.readAsDataURL(blob);
  } catch (err) {
    if (msg) msg.textContent = err.message;
    toast(err.message, "err");
  }
  btn.disabled = false;
  btn.textContent = "Generate AI Try-On";
});
