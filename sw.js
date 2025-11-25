
self.addEventListener('install', function(e){
  self.skipWaiting();
});
self.addEventListener('fetch', function(e){
  // simple offline fallback could be added
});
