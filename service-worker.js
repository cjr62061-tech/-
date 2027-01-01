const CACHE = "hamara-ai-v26";
const FILES = [
  "./", "index.html", "style.css", "app.js", "firebase.js",
  "brain-link.js", "apps.js", "character.js", "chat.js",
  "game.js", "admin.js", "cozy.js", "panels.js", "friends.js",
  "animation.js", "video-ai.js", "voice.js", "music-auto.js",
  "save.js", "upgrade.js", "download.js", "shop.js",
  "reward.js", "photo.js", "story.js", "quiz.js", "song.js",
  "private.js", "theme.js", "room.js", "gift.js", "daily.js",
  "manifest.json", "icon-192.png", "icon-512.png",
  "lib/lucide.min.js", "lib/socket.io.min.js",
  "lib/three.module.js", "lib/GLTFLoader.js", "lib/GLTFExporter.js"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c =>
    Promise.allSettled(FILES.map(f => c.add(f)))));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(
      keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = e.request.url;
  if(url.includes("onrender.com") || url.includes("firebase") ||
     url.includes("googleapis") || url.includes("socket.io/") ||
     url.includes("pollinations")){
    return;
  }
  e.respondWith(caches.match(e.request).then(saved => {
    const netSe = fetch(e.request).then(res => {
      if(res.ok && e.request.method === "GET"){
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return res;
    }).catch(() => saved || caches.match("index.html"));
    return saved || netSe;
  }));
});