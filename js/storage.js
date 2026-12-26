/* MyStyle AI — IndexedDB Storage */
const DB = "mystyle_final_v1";
const VER = 1;

function openDB() {
  return new Promise((res, rej) => {
    const r = indexedDB.open(DB, VER);
    r.onupgradeneeded = e => {
      const db = e.target.result;
      ["clothes","outfits","profile","tryons","timeline","quiz","settings"].forEach(s => {
        if (!db.objectStoreNames.contains(s)) db.createObjectStore(s, {keyPath:"id"});
      });
    };
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}

async function put(store, item) {
  const db = await openDB();
  return new Promise((res, rej) => {
    const tx = db.transaction(store, "readwrite");
    tx.objectStore(store).put(item);
    tx.oncomplete = () => { db.close(); res(); };
    tx.onerror = () => { db.close(); rej(tx.error); };
  });
}

async function getAll(store) {
  const db = await openDB();
  return new Promise((res, rej) => {
    const tx = db.transaction(store, "readonly");
    const r = tx.objectStore(store).getAll();
    r.onsuccess = () => { db.close(); res(r.result || []); };
    r.onerror = () => { db.close(); rej(r.error); };
  });
}

async function getOne(store, id) {
  const db = await openDB();
  return new Promise((res, rej) => {
    const tx = db.transaction(store, "readonly");
    const r = tx.objectStore(store).get(id);
    r.onsuccess = () => { db.close(); res(r.result); };
    r.onerror = () => { db.close(); rej(r.error); };
  });
}

async function del(store, id) {
  const db = await openDB();
  return new Promise((res, rej) => {
    const tx = db.transaction(store, "readwrite");
    tx.objectStore(store).delete(id);
    tx.oncomplete = () => { db.close(); res(); };
    tx.onerror = () => { db.close(); rej(tx.error); };
  });
}

window.S = {
  saveCloth: i => put("clothes", i),
  getClothes: () => getAll("clothes"),
  delCloth: id => del("clothes", id),
  saveOutfit: i => put("outfits", i),
  getOutfits: () => getAll("outfits"),
  delOutfit: id => del("outfits", id),
  saveProfile: i => put("profile", {...i, id:"main"}),
  getProfile: () => getOne("profile", "main"),
  saveTryon: i => put("tryons", i),
  getTryons: () => getAll("tryons"),
  addEvent: i => put("timeline", i),
  getEvents: () => getAll("timeline"),
  saveQuiz: i => put("quiz", {...i, id:"result"}),
  getQuiz: () => getOne("quiz", "result"),
};
