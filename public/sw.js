// Network only: no private data or pages cached.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode!=='navigate'||new URL(e.request.url).origin!==self.location.origin)return;e.respondWith(fetch(e.request,{cache:'no-store'}).catch(()=>new Response('<!doctype html><html lang="es"><meta charset="utf-8"><title>Lift Market</title><body style="font-family:system-ui;padding:32px"><h1>Lift Market</h1><p>Sin conexión. Los registros privados requieren autenticación en Supabase.</p><a href="./">Reintentar</a></body></html>',{status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})));});
