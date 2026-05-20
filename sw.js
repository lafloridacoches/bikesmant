/* Archivo 3: sw.js (Service Worker) */
const CACHE_NAME = 'motomant-v1'; // <-- Cuando yo cambie este v1 a v2, tu app se actualizará sola
const ASSETS = [
  'index.html',
  'manifest.json',
  'https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4',
  'https://unpkg.com/lucide@latest'
];

// Instalar y guardar archivos base en caché local para que funcione sin internet
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting(); // Obliga a activar el nuevo código de inmediato
});

// Estrategia: Busca en internet primero para ver si hay cambios, si falla usa la caché guardada
self.addEventListener('fetch', (e) => {
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const resClone = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(e.request, resClone));
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});