// Truckshop Hilfecenter - Service Worker
// Ermöglicht Offline-Funktionalität und App-Installation

const CACHE_NAME = 'truckshop-help-v1.1.0';
const STATIC_CACHE = 'truckshop-static-v1.1.0';
const DYNAMIC_CACHE = 'truckshop-dynamic-v1.1.0';

// Dateien die im Cache gespeichert werden sollen
const STATIC_FILES = [
    '/',
    '/index.html',
    '/manifest.json',
    '/css/style.css',
    '/js/app.js',
    '/js/troubleshooting.js',
    '/js/troubleshooting-data.js',
    '/js/pwa.js',
    '/icons/icon-192x192.png',
    '/icons/icon-512x512.png',
    // CDN Resources
    'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap',
    'https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css',
    'https://cdn.tailwindcss.com'
];

// Install Event - Cache statische Dateien
self.addEventListener('install', event => {
    console.log('Service Worker: Installing...');
    
    event.waitUntil(
        caches.open(STATIC_CACHE)
            .then(cache => {
                console.log('Service Worker: Caching static files...');
                return cache.addAll(STATIC_FILES);
            })
            .catch(err => {
                console.log('Service Worker: Cache failed', err);
            })
    );
    
    // Aktiviere sofort den neuen Service Worker
    self.skipWaiting();
});

// Activate Event - Alte Caches löschen
self.addEventListener('activate', event => {
    console.log('Service Worker: Activating...');
    
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cache => {
                    if (cache !== STATIC_CACHE && cache !== DYNAMIC_CACHE) {
                        console.log('Service Worker: Deleting old cache', cache);
                        return caches.delete(cache);
                    }
                })
            );
        })
    );
    
    // Übernehme sofort die Kontrolle über alle Clients
    return self.clients.claim();
});

// Fetch Event - Netzwerk-Anfragen abfangen
self.addEventListener('fetch', event => {
    const { request } = event;
    
    // Skip non-GET requests
    if (request.method !== 'GET') {
        return;
    }
    
    // Skip Chrome extension requests
    if (request.url.startsWith('chrome-extension://')) {
        return;
    }
    
    // Kritische Dateien die immer aktuell sein sollen (Network First)
    const criticalFiles = [
        '/js/troubleshooting-data.js',
        '/js/troubleshooting.js',
        '/js/app.js'
    ];
    
    const isCriticalFile = criticalFiles.some(file => request.url.includes(file));
    
    if (isCriticalFile) {
        // Network First für kritische Dateien
        event.respondWith(
            fetch(request)
                .then(fetchRes => {
                    // Update Cache mit neuer Version
                    if (fetchRes.status === 200) {
                        const responseClone = fetchRes.clone();
                        caches.open(STATIC_CACHE)
                            .then(cache => {
                                cache.put(request, responseClone);
                            });
                    }
                    return fetchRes;
                })
                .catch(() => {
                    // Fallback auf Cache bei Netzwerk-Problemen
                    return caches.match(request);
                })
        );
    } else {
        // Cache First für andere Dateien (Performance)
        event.respondWith(
            caches.match(request)
                .then(cacheRes => {
                    // Wenn im Cache gefunden, gib Cache-Version zurück
                    if (cacheRes) {
                        return cacheRes;
                    }
                    
                    // Sonst versuche Netzwerk-Request
                    return fetch(request)
                        .then(fetchRes => {
                            // Klone Response für Cache
                            const responseClone = fetchRes.clone();
                            
                            // Cache dynamische Inhalte
                            if (fetchRes.status === 200) {
                                caches.open(DYNAMIC_CACHE)
                                    .then(cache => {
                                        cache.put(request, responseClone);
                                    });
                            }
                            
                            return fetchRes;
                        })
                        .catch(err => {
                            console.log('Service Worker: Fetch failed', err);
                            
                            // Fallback für Offline-Modus
                            if (request.destination === 'document') {
                                return caches.match('/index.html');
                            }
                            
                            // Fallback für Bilder
                            if (request.destination === 'image') {
                                return new Response(
                                    '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><rect width="200" height="200" fill="#f3f4f6"/><text x="100" y="100" text-anchor="middle" dy="0.3em" font-family="Arial" font-size="14" fill="#6b7280">Offline</text></svg>',
                                    { headers: { 'Content-Type': 'image/svg+xml' } }
                                );
                            }
                            
                            // Standard Offline-Nachricht
                            return new Response(
                                JSON.stringify({ error: 'Offline - Bitte versuchen Sie es später erneut' }),
                                { 
                                    headers: { 'Content-Type': 'application/json' },
                                    status: 503
                                }
                            );
                        });
                })
        );
    }
});

// Background Sync für Offline-Aktionen
self.addEventListener('sync', event => {
    console.log('Service Worker: Background sync', event.tag);
    
    if (event.tag === 'background-sync') {
        event.waitUntil(
            // Hier könnten offline gespeicherte Aktionen synchronisiert werden
            syncOfflineActions()
        );
    }
});

// Push Notifications (für zukünftige Features)
self.addEventListener('push', event => {
    console.log('Service Worker: Push received');
    
    if (event.data) {
        const data = event.data.json();
        
        const options = {
            body: data.body || 'Neue Nachricht von Truckshop',
            icon: '/icons/icon-192x192.png',
            badge: '/icons/icon-72x72.png',
            vibrate: [100, 50, 100],
            data: data.url || '/',
            actions: [
                {
                    action: 'open',
                    title: 'Öffnen',
                    icon: '/icons/icon-72x72.png'
                },
                {
                    action: 'close',
                    title: 'Schließen'
                }
            ]
        };
        
        event.waitUntil(
            self.registration.showNotification(data.title || 'Truckshop Hilfecenter', options)
        );
    }
});

// Notification Click Handler
self.addEventListener('notificationclick', event => {
    console.log('Service Worker: Notification clicked');
    
    event.notification.close();
    
    if (event.action === 'open' || !event.action) {
        event.waitUntil(
            clients.openWindow(event.notification.data || '/')
        );
    }
});

// Message Handler für Kommunikation mit der App
self.addEventListener('message', event => {
    console.log('Service Worker: Message received', event.data);
    
    if (event.data && event.data.type) {
        switch (event.data.type) {
            case 'SKIP_WAITING':
                self.skipWaiting();
                break;
            case 'GET_VERSION':
                event.ports[0].postMessage({ version: CACHE_NAME });
                break;
            case 'CLEAR_CACHE':
                clearAllCaches().then(() => {
                    event.ports[0].postMessage({ success: true });
                });
                break;
        }
    }
});

// Hilfsfunktionen
async function syncOfflineActions() {
    // Placeholder für Offline-Synchronisation
    console.log('Service Worker: Syncing offline actions...');
    return Promise.resolve();
}

async function clearAllCaches() {
    const cacheNames = await caches.keys();
    return Promise.all(
        cacheNames.map(cacheName => caches.delete(cacheName))
    );
}

// Periodische Cache-Bereinigung
function cleanupOldCaches() {
    const maxAge = 24 * 60 * 60 * 1000; // 24 Stunden
    
    caches.keys().then(cacheNames => {
        cacheNames.forEach(cacheName => {
            if (cacheName.startsWith('truckshop-dynamic-')) {
                caches.open(cacheName).then(cache => {
                    cache.keys().then(requests => {
                        requests.forEach(request => {
                            cache.match(request).then(response => {
                                if (response) {
                                    const cachedDate = new Date(response.headers.get('date'));
                                    if (Date.now() - cachedDate.getTime() > maxAge) {
                                        cache.delete(request);
                                    }
                                }
                            });
                        });
                    });
                });
            }
        });
    });
}

// Cleanup alle 6 Stunden
setInterval(cleanupOldCaches, 6 * 60 * 60 * 1000);
