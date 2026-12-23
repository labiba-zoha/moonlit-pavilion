const key='moonlit-v11'
const files=[
  './',
  'index.html',
  'style.css',
  'stories.js',
  'fx.js',
  'game.js',
  'translator.js',
  'catalog.js',
  'admin.js',
  'floors.js',
  'bg_xianxia_mountains.jpg',
  'bg_ancient_teahouse.jpg',
  'bg_ancient_courtyard.jpg',
  'lower.png',
  'upper.png',
  'floor_xianxia.jpg',
  'floor_wuxia.jpg',
  'covers.png',
  'library.png',
  'rooms.png',
  'manifest.webmanifest',
  'icon192.png',
  'icon512.png'
]
self.addEventListener('install',event=>event.waitUntil(caches.open(key).then(cache=>cache.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  const old=await caches.keys()
  await Promise.all(old.filter(k=>k.startsWith('moonlit-')&&k!==key).map(k=>caches.delete(k)))
  await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
  if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)
    e.respondWith(caches.open(key).then(async c=>(await c.match(e.request))||fetch(e.request)))
})
