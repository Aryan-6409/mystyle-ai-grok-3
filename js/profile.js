async function loadProfile() {
  const p = await S.getProfile();
  if (!p) return;
  const map = {
    profileName: "name", gender: "gender", age: "age", height: "height",
    weight: "weight", shoulders: "shoulders", chest: "chest", waist: "waist",
    hips: "hips", inseam: "inseam", skinTone: "skinTone", undertone: "undertone",
    hairColor: "hairColor", bodyShape: "bodyShape", fitPreference: "fitPreference",
    stylePreference: "stylePreference"
  };
  Object.entries(map).forEach(([elId, key]) => {
    const el = document.getElementById(elId);
    if (el && p[key] != null) el.value = p[key];
  });
  if (p.frontPhoto) {
    const img = document.getElementById("frontPreview");
    if (img) { img.src = p.frontPhoto; img.hidden = false; }
  }
}

document.getElementById("bodyProfileForm")?.addEventListener("submit", async e => {
  e.preventDefault();
  const get = id => document.getElementById(id)?.value;
  const profile = {
    name: get("profileName"), gender: get("gender"), age: get("age"),
    height: get("height"), weight: get("weight"), shoulders: get("shoulders"),
    chest: get("chest"), waist: get("waist"), hips: get("hips"), inseam: get("inseam"),
    skinTone: get("skinTone"), undertone: get("undertone"), hairColor: get("hairColor"),
    bodyShape: get("bodyShape"), fitPreference: get("fitPreference"),
    stylePreference: get("stylePreference"), updatedAt: Date.now()
  };

  const front = document.getElementById("frontPhoto")?.files[0];
  if (front) profile.frontPhoto = await fileURL(front);

  await S.saveProfile(profile);
  await S.addEvent({ id: uid(), date: new Date().toISOString(), text: "Updated body profile" });
  const msg = document.getElementById("profileMessage");
  if (msg) msg.textContent = "Profile saved successfully.";
  toast("Profile saved", "ok");
});

document.getElementById("deleteProfileButton")?.addEventListener("click", async () => {
  if (!confirm("Delete your body profile?")) return;
  await S.saveProfile({ name: "" });
  document.getElementById("bodyProfileForm")?.reset();
  const msg = document.getElementById("profileMessage");
  if (msg) msg.textContent = "Profile deleted.";
  toast("Profile deleted", "ok");
});

document.getElementById("frontPhoto")?.addEventListener("change", e => {
  const f = e.target.files[0];
  if (!f) return;
  const img = document.getElementById("frontPreview");
  if (img) { img.src = URL.createObjectURL(f); img.hidden = false; }
});

document.getElementById("sidePhoto")?.addEventListener("change", e => {
  const f = e.target.files[0];
  if (!f) return;
  const img = document.getElementById("sidePreview");
  if (img) { img.src = URL.createObjectURL(f); img.hidden = false; }
});

document.addEventListener("DOMContentLoaded", loadProfile);
