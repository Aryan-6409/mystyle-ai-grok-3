/* MyStyle AI — Shared utilities */
window.API = "https://mystyle-ai-2.onrender.com";

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function toast(msg, type = "") {
  let c = document.getElementById("toasts");
  if (!c) {
    c = document.createElement("div");
    c.id = "toasts";
    document.body.appendChild(c);
  }
  const el = document.createElement("div");
  el.className = "toast " + type;
  el.textContent = msg;
  c.appendChild(el);
  setTimeout(() => el.remove(), 3600);
}

function fileURL(file) {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(r.result);
    r.onerror = rej;
    r.readAsDataURL(file);
  });
}

function fmtDate(d) {
  return new Date(d).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

/* Mobile nav */
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("menuBtn");
  const nav = document.getElementById("mobileNav");
  const close = document.getElementById("closeMenu");
  if (btn && nav) btn.onclick = () => nav.classList.add("open");
  if (close && nav) close.onclick = () => nav.classList.remove("open");
  nav?.querySelectorAll("a").forEach(a => a.onclick = () => nav.classList.remove("open"));
});
