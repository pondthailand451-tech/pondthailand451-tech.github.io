// เก็บตัวแอปไว้ในเครื่องเพื่อให้เปิดได้แม้ไม่มีอินเทอร์เน็ต ไม่ยุ่งกับคำตอบของผู้ใช้
const NAME = 'app-010386fe4e7f', CORE = ["./","./anuphan-latin-400-normal-BQH10Ma6.woff2","./anuphan-latin-500-normal-DE4mzdQz.woff2","./anuphan-latin-600-normal-C3byZ5Vp.woff2","./anuphan-latin-700-normal-WxQNlaBM.woff2","./anuphan-thai-400-normal-CYPG-7cc.woff2","./anuphan-thai-500-normal-CZoh8WWr.woff2","./anuphan-thai-600-normal-Co7SjXAc.woff2","./anuphan-thai-700-normal-rOsLv-jZ.woff2","./app-Byin8YxA.js","./fredoka-latin-500-normal-B0JifZgm.woff2","./fredoka-latin-600-normal-C4zohCW5.woff2","./icon-180.png","./icon-512.png","./index-B3qiJmEA.css","./manifest.webmanifest","./mitr-latin-400-normal-CwbkLQ4a.woff2","./mitr-latin-500-normal-BmClOow2.woff2","./mitr-latin-600-normal-kSdUWQ3Q.woff2","./mitr-thai-400-normal-CXWaAdVj.woff2","./mitr-thai-500-normal-CVdBrEVH.woff2","./mitr-thai-600-normal-DFYMNGrH.woff2"];
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())));
const fresh = async req => { const r = await fetch(req); if (r.ok && r.status === 200) { const c = await caches.open(NAME); await c.put(req, r.clone()); } return r; };
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // หน้าแรกเอาของใหม่ก่อน นอกนั้นใช้ที่เก็บไว้ เพราะชื่อไฟล์หรือรุ่นของที่เก็บเปลี่ยนทุกครั้งที่ออกรุ่น
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).catch(() => caches.match('./')));
  else e.respondWith(caches.open(NAME).then(c => c.match(e.request)).then(r => r || fresh(e.request)));
});
