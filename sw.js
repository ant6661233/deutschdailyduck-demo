const CACHE='deutsch-daily-v79-study-cover-public-demo';
const FILES=['./skills.js?v=76','./lexicon.js?v=73','./alltag.js?v=76','./journey.js?v=78','./journey.css?v=79','./pages.css?v=72','./pages.js?v=73','./error-page.js?v=76','./daily.css?v=45','./daily.css','./book-reader.css','./goethe-practice.css','./b1-path.css','./connectors.css','./learning-tools.css','./daily.js?v=76','./book-data.js','./book-reader.js','./frank-practice-data.js','./goethe-practice-data.js','./goethe-practice.js','./b1-path-data.js','./b1-path.js?v=76','./connectors-data.js','./connectors.js','./learning-tools-data.js','./learning-tools.js?v=73','./home.js?v=72','./duck-footprints.png','./duck-state-full-v2.png','./duck-state-middle-v2.png','./duck-state-hungry-v2.png','./error-ducks-banner.png','./duck-logo.png','./duck-quack.mp3','./rules-banner-second.png','./sources-ducks-enhanced.png','./duck-gallery/duck-1.svg','./duck-gallery/duck-2.svg','./duck-gallery/duck-3.svg','./duck-gallery/duck-4.svg','./DeutschDaily.html','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES).then(()=>cache.add('./fonts/Inter-Variable.ttf').catch(()=>{}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('deutsch-daily-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{if(new URL(event.request.url).pathname.startsWith('/api/')||event.request.method!=='GET')return;event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy))}return response}).catch(()=>caches.match('./DeutschDaily.html'))))});








