// Truckshop Hilfecenter - PWA Features
// App-Installation und Service Worker Management

class PWAManager {
    constructor() {
        this.deferredPrompt = null;
        this.isInstalled = false;
        this.serviceWorker = null;
        
        this.init();
    }
    
    init() {
        this.registerServiceWorker();
        this.setupInstallPrompt();
        this.checkInstallStatus();
        this.bindInstallEvents();
    }
    
    async registerServiceWorker() {
        if ('serviceWorker' in navigator) {
            try {
                const registration = await navigator.serviceWorker.register('/sw.js');
                this.serviceWorker = registration;
                
                console.log('Service Worker registered successfully:', registration.scope);
                
                // Handle Service Worker Updates
                registration.addEventListener('updatefound', () => {
                    const newWorker = registration.installing;
                    
                    newWorker.addEventListener('statechange', () => {
                        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                            this.showUpdateAvailable();
                        }
                    });
                });
                
                // Check for updates every 30 minutes
                setInterval(() => {
                    registration.update();
                }, 30 * 60 * 1000);
                
            } catch (error) {
                console.error('Service Worker registration failed:', error);
            }
        } else {
            console.log('Service Workers not supported');
        }
    }
    
    setupInstallPrompt() {
        // Listen for install prompt
        window.addEventListener('beforeinstallprompt', (event) => {
            console.log('PWA: Install prompt available');
            
            // Prevent default install prompt
            event.preventDefault();
            
            // Store event for later use
            this.deferredPrompt = event;
            
            // Show custom install banner
            this.showInstallBanner();
        });
        
        // Listen for app installation
        window.addEventListener('appinstalled', () => {
            console.log('PWA: App installed successfully');
            this.isInstalled = true;
            this.hideInstallBanner();
            this.showToast('App erfolgreich installiert!', 'success');
            
            // Track installation
            this.trackInstallation();
        });
    }
    
    checkInstallStatus() {
        // Check if running as installed PWA
        if (window.matchMedia('(display-mode: standalone)').matches) {
            this.isInstalled = true;
            console.log('PWA: Running as installed app');
        }
        
        // Check if running in PWA mode
        if (window.navigator.standalone || window.matchMedia('(display-mode: standalone)').matches) {
            document.body.classList.add('pwa-mode');
        }
        
        // iOS Safari detection
        if (this.isIOSSafari()) {
            this.showIOSInstallInstructions();
        }
    }
    
    bindInstallEvents() {
        const installBtn = document.getElementById('installBtn');
        const dismissBtn = document.getElementById('dismissBtn');
        
        if (installBtn) {
            installBtn.addEventListener('click', () => this.installApp());
        }
        
        if (dismissBtn) {
            dismissBtn.addEventListener('click', () => this.dismissInstallBanner());
        }
    }
    
    showInstallBanner() {
        const banner = document.getElementById('installBanner');
        if (banner && !this.isInstalled) {
            banner.classList.remove('hidden');
            banner.classList.add('slide-in-left');
            
            // Auto-hide after 10 seconds
            setTimeout(() => {
                if (!this.isInstalled) {
                    this.dismissInstallBanner();
                }
            }, 10000);
        }
    }
    
    hideInstallBanner() {
        const banner = document.getElementById('installBanner');
        if (banner) {
            banner.classList.add('hidden');
        }
    }
    
    dismissInstallBanner() {
        this.hideInstallBanner();
        
        // Remember dismissal for 24 hours
        localStorage.setItem('installBannerDismissed', Date.now().toString());
    }
    
    async installApp() {
        if (!this.deferredPrompt) {
            console.log('PWA: No install prompt available');
            return;
        }
        
        try {
            // Show install prompt
            this.deferredPrompt.prompt();
            
            // Wait for user response
            const { outcome } = await this.deferredPrompt.userChoice;
            
            if (outcome === 'accepted') {
                console.log('PWA: User accepted install');
                this.trackInstallation('accepted');
            } else {
                console.log('PWA: User dismissed install');
                this.trackInstallation('dismissed');
            }
            
            // Clear prompt
            this.deferredPrompt = null;
            
        } catch (error) {
            console.error('PWA: Install failed:', error);
            this.showToast('Installation fehlgeschlagen', 'error');
        }
    }
    
    isIOSSafari() {
        const userAgent = window.navigator.userAgent.toLowerCase();
        const isIOS = /ipad|iphone|ipod/.test(userAgent);
        const isInStandaloneMode = ('standalone' in window.navigator) && window.navigator.standalone;
        
        return isIOS && !isInStandaloneMode;
    }
    
    showIOSInstallInstructions() {
        const banner = document.getElementById('installBanner');
        if (banner) {
            banner.innerHTML = `
                <div class="container mx-auto flex items-center justify-between">
                    <div class="flex items-center">
                        <i class="fas fa-mobile-alt mr-2"></i>
                        <span class="text-sm">Zum Homescreen hinzufügen: Teilen-Button → "Zum Home-Bildschirm"</span>
                    </div>
                    <button id="dismissBtn" class="text-white hover:text-gray-200">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            `;
            banner.classList.remove('hidden');
            
            // Re-bind dismiss button
            banner.querySelector('#dismissBtn').addEventListener('click', () => {
                this.dismissInstallBanner();
            });
        }
    }
    
    showUpdateAvailable() {
        const updateToast = document.createElement('div');
        updateToast.className = 'message-toast info';
        updateToast.innerHTML = `
            <div class="flex items-center justify-between">
                <div class="flex items-center">
                    <i class="fas fa-download mr-3"></i>
                    <div>
                        <div class="font-medium">Update verfügbar</div>
                        <div class="text-sm opacity-75">Neue Version der App ist bereit</div>
                    </div>
                </div>
                <button onclick="pwaManager.applyUpdate()" class="bg-white bg-opacity-20 hover:bg-opacity-30 px-3 py-1 rounded text-sm font-medium ml-4">
                    Aktualisieren
                </button>
            </div>
        `;
        
        document.body.appendChild(updateToast);
        
        // Auto-remove after 30 seconds
        setTimeout(() => {
            if (updateToast.parentNode) {
                updateToast.remove();
            }
        }, 30000);
    }
    
    applyUpdate() {
        if (this.serviceWorker && this.serviceWorker.waiting) {
            // Tell service worker to skip waiting
            this.serviceWorker.waiting.postMessage({ type: 'SKIP_WAITING' });
            
            // Reload page to get new version
            window.location.reload();
        }
    }
    
    trackInstallation(outcome = 'unknown') {
        // Track installation for analytics
        console.log('PWA: Installation tracked:', outcome);
        
        // Here you could send analytics data
        // gtag('event', 'pwa_install', { outcome: outcome });
    }
    
    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `message-toast ${type}`;
        toast.innerHTML = `
            <div class="flex items-center">
                <i class="fas fa-${type === 'error' ? 'exclamation-triangle' : type === 'success' ? 'check-circle' : 'info-circle'} mr-3"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            if (toast.parentNode) {
                toast.remove();
            }
        }, 5000);
    }
    
    // Offline Status Management
    setupOfflineHandling() {
        window.addEventListener('online', () => {
            this.showToast('Verbindung wiederhergestellt', 'success');
            document.body.classList.remove('offline');
        });
        
        window.addEventListener('offline', () => {
            this.showToast('Offline-Modus aktiv', 'warning');
            document.body.classList.add('offline');
        });
        
        // Initial status
        if (!navigator.onLine) {
            document.body.classList.add('offline');
        }
    }
    
    // Cache Management
    async clearCache() {
        if (this.serviceWorker) {
            try {
                const channel = new MessageChannel();
                
                return new Promise((resolve) => {
                    channel.port1.onmessage = (event) => {
                        resolve(event.data.success);
                    };
                    
                    this.serviceWorker.active.postMessage(
                        { type: 'CLEAR_CACHE' },
                        [channel.port2]
                    );
                });
            } catch (error) {
                console.error('Cache clear failed:', error);
                return false;
            }
        }
        return false;
    }
    
    // App Info
    async getAppInfo() {
        let version = '1.0.0';
        
        if (this.serviceWorker) {
            try {
                const channel = new MessageChannel();
                
                version = await new Promise((resolve) => {
                    channel.port1.onmessage = (event) => {
                        resolve(event.data.version || '1.0.0');
                    };
                    
                    this.serviceWorker.active.postMessage(
                        { type: 'GET_VERSION' },
                        [channel.port2]
                    );
                });
            } catch (error) {
                console.error('Version check failed:', error);
            }
        }
        
        return {
            version: version,
            isInstalled: this.isInstalled,
            isOnline: navigator.onLine,
            isPWA: window.matchMedia('(display-mode: standalone)').matches
        };
    }
}

// Initialize PWA Manager
let pwaManager;

document.addEventListener('DOMContentLoaded', () => {
    pwaManager = new PWAManager();
    pwaManager.setupOfflineHandling();
});

// Global functions
window.pwaManager = pwaManager;
