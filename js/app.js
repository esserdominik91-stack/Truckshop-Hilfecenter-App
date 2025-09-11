// Truckshop Hilfecenter - Main App Logic
// Hauptanwendungslogik und Utilities

class TruckshopApp {
    constructor() {
        this.version = '1.0.0';
        this.debug = false;
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.initializeTheme();
        this.setupAccessibility();
        this.trackPageLoad();
        
        console.log('Truckshop Hilfecenter v' + this.version + ' initialized');
    }
    
    setupEventListeners() {
        // Global keyboard shortcuts
        document.addEventListener('keydown', (event) => {
            // Escape key - go back
            if (event.key === 'Escape') {
                if (troubleshootingEngine && troubleshootingEngine.currentSession) {
                    troubleshootingEngine.goBack();
                }
            }
            
            // Alt + H - go home
            if (event.altKey && event.key === 'h') {
                if (troubleshootingEngine) {
                    troubleshootingEngine.goHome();
                }
            }
        });
        
        // Handle offline/online status
        window.addEventListener('online', () => {
            this.handleConnectionChange(true);
        });
        
        window.addEventListener('offline', () => {
            this.handleConnectionChange(false);
        });
        
        // Handle visibility changes (tab switching)
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden) {
                this.handleAppResume();
            }
        });
        
        // Handle resize for responsive updates
        window.addEventListener('resize', this.debounce(() => {
            this.handleResize();
        }, 250));
        
        // Cache refresh button
        document.addEventListener('DOMContentLoaded', () => {
            const cacheRefreshBtn = document.getElementById('cacheRefreshBtn');
            if (cacheRefreshBtn) {
                cacheRefreshBtn.addEventListener('click', () => this.forceAppUpdate());
            }
        });
    }
    
    initializeTheme() {
        // Check for saved theme preference
        const savedTheme = localStorage.getItem('truckshop-theme');
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        const theme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
        this.setTheme(theme);
        
        // Listen for system theme changes
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            if (!localStorage.getItem('truckshop-theme')) {
                this.setTheme(e.matches ? 'dark' : 'light');
            }
        });
    }
    
    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('truckshop-theme', theme);
        
        // Update meta theme-color for mobile browsers
        const metaThemeColor = document.querySelector('meta[name="theme-color"]');
        if (metaThemeColor) {
            metaThemeColor.setAttribute('content', theme === 'dark' ? '#1f2937' : '#1e40af');
        }
    }
    
    setupAccessibility() {
        // Improve focus management
        document.addEventListener('focusin', (event) => {
            if (event.target.matches('button, a, input, select, textarea')) {
                event.target.classList.add('focused');
            }
        });
        
        document.addEventListener('focusout', (event) => {
            event.target.classList.remove('focused');
        });
        
        // Skip link for screen readers
        this.addSkipLink();
        
        // Announce page changes for screen readers
        this.setupAriaLiveRegion();
    }
    
    addSkipLink() {
        const skipLink = document.createElement('a');
        skipLink.href = '#main';
        skipLink.textContent = 'Zum Hauptinhalt springen';
        skipLink.className = 'sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-blue-600 text-white px-4 py-2 rounded z-50';
        
        document.body.insertBefore(skipLink, document.body.firstChild);
    }
    
    setupAriaLiveRegion() {
        const ariaLive = document.createElement('div');
        ariaLive.id = 'aria-live-region';
        ariaLive.setAttribute('aria-live', 'polite');
        ariaLive.setAttribute('aria-atomic', 'true');
        ariaLive.className = 'sr-only';
        
        document.body.appendChild(ariaLive);
    }
    
    announceToScreenReader(message) {
        const ariaLive = document.getElementById('aria-live-region');
        if (ariaLive) {
            ariaLive.textContent = message;
            
            // Clear after announcement
            setTimeout(() => {
                ariaLive.textContent = '';
            }, 1000);
        }
    }
    
    handleConnectionChange(isOnline) {
        const status = isOnline ? 'online' : 'offline';
        document.body.setAttribute('data-connection', status);
        
        if (isOnline) {
            this.announceToScreenReader('Internetverbindung wiederhergestellt');
        } else {
            this.announceToScreenReader('Offline-Modus aktiv');
        }
    }
    
    handleAppResume() {
        // Check for updates when app becomes visible
        if (pwaManager && pwaManager.serviceWorker) {
            pwaManager.serviceWorker.update();
        }
        
        // Refresh connection status
        this.handleConnectionChange(navigator.onLine);
    }
    
    handleResize() {
        // Update viewport height for mobile browsers
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
        
        // Update responsive classes
        this.updateResponsiveClasses();
    }
    
    updateResponsiveClasses() {
        const width = window.innerWidth;
        const body = document.body;
        
        // Remove existing responsive classes
        body.classList.remove('mobile', 'tablet', 'desktop');
        
        // Add appropriate class
        if (width < 768) {
            body.classList.add('mobile');
        } else if (width < 1024) {
            body.classList.add('tablet');
        } else {
            body.classList.add('desktop');
        }
    }
    
    // Utility Functions
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    }
    
    // Analytics and Tracking
    async forceAppUpdate() {
        const btn = document.getElementById('cacheRefreshBtn');
        const icon = btn.querySelector('i');
        
        try {
            // Show loading state
            icon.className = 'fas fa-spinner fa-spin mr-1';
            btn.disabled = true;
            
            // Clear cache and reload
            if (window.pwaManager) {
                await window.pwaManager.clearCache();
            }
            
            // Force reload from server
            window.location.reload(true);
            
        } catch (error) {
            console.error('App update failed:', error);
            
            // Reset button state
            icon.className = 'fas fa-sync-alt mr-1';
            btn.disabled = false;
            
            // Show error message
            this.showToast('Update fehlgeschlagen. Bitte versuchen Sie es erneut.', 'error');
        }
    }
    
    showToast(message, type = 'info') {
        // Create toast notification
        const toast = document.createElement('div');
        toast.className = `message-toast ${type}`;
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'error' ? '#dc2626' : type === 'success' ? '#16a34a' : '#1e40af'};
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            z-index: 9999;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            max-width: 300px;
            word-wrap: break-word;
        `;
        toast.innerHTML = `
            <div class="flex items-center">
                <i class="fas fa-${type === 'error' ? 'exclamation-triangle' : type === 'success' ? 'check-circle' : 'info-circle'} mr-3"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(toast);
        
        // Remove after 5 seconds
        setTimeout(() => {
            if (toast.parentNode) {
                toast.remove();
            }
        }, 5000);
    }
    
    trackPageLoad() {
        const loadTime = performance.now();
        
        // Track basic metrics
        this.trackEvent('page_load', {
            load_time: Math.round(loadTime),
            user_agent: navigator.userAgent,
            screen_resolution: `${screen.width}x${screen.height}`,
            viewport_size: `${window.innerWidth}x${window.innerHeight}`,
            is_mobile: /Mobile|Android|iPhone|iPad/.test(navigator.userAgent),
            is_pwa: window.matchMedia('(display-mode: standalone)').matches
        });
    }
    
    trackEvent(eventName, properties = {}) {
        // Enhanced event tracking with context
        const eventData = {
            event: eventName,
            timestamp: Date.now(),
            session_id: this.getSessionId(),
            app_version: this.version,
            ...properties
        };
        
        if (this.debug) {
            console.log('Track Event:', eventData);
        }
        
        // Here you could send to analytics service
        // gtag('event', eventName, properties);
        // analytics.track(eventName, eventData);
    }
    
    getSessionId() {
        let sessionId = sessionStorage.getItem('truckshop-session-id');
        
        if (!sessionId) {
            sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
            sessionStorage.setItem('truckshop-session-id', sessionId);
        }
        
        return sessionId;
    }
    
    // Error Handling
    setupErrorHandling() {
        window.addEventListener('error', (event) => {
            this.handleError(event.error, 'javascript_error', {
                message: event.message,
                filename: event.filename,
                lineno: event.lineno,
                colno: event.colno
            });
        });
        
        window.addEventListener('unhandledrejection', (event) => {
            this.handleError(event.reason, 'unhandled_promise_rejection');
        });
    }
    
    handleError(error, type = 'unknown', context = {}) {
        console.error('App Error:', error);
        
        const errorData = {
            error_type: type,
            error_message: error.message || error,
            error_stack: error.stack,
            user_agent: navigator.userAgent,
            url: window.location.href,
            timestamp: new Date().toISOString(),
            ...context
        };
        
        // Track error
        this.trackEvent('app_error', errorData);
        
        // Show user-friendly error message
        if (troubleshootingEngine) {
            troubleshootingEngine.showToast(
                'Ein unerwarteter Fehler ist aufgetreten. Bitte versuchen Sie es erneut.', 
                'error'
            );
        }
    }
    
    // Performance Monitoring
    measurePerformance(name, fn) {
        const start = performance.now();
        
        try {
            const result = fn();
            
            // Handle async functions
            if (result && typeof result.then === 'function') {
                return result.finally(() => {
                    const end = performance.now();
                    this.trackEvent('performance_measure', {
                        operation: name,
                        duration: Math.round(end - start)
                    });
                });
            } else {
                const end = performance.now();
                this.trackEvent('performance_measure', {
                    operation: name,
                    duration: Math.round(end - start)
                });
                return result;
            }
        } catch (error) {
            const end = performance.now();
            this.trackEvent('performance_measure', {
                operation: name,
                duration: Math.round(end - start),
                error: true
            });
            throw error;
        }
    }
    
    // Data Management
    saveToLocalStorage(key, data) {
        try {
            localStorage.setItem(`truckshop-${key}`, JSON.stringify(data));
            return true;
        } catch (error) {
            console.error('LocalStorage save failed:', error);
            return false;
        }
    }
    
    loadFromLocalStorage(key, defaultValue = null) {
        try {
            const data = localStorage.getItem(`truckshop-${key}`);
            return data ? JSON.parse(data) : defaultValue;
        } catch (error) {
            console.error('LocalStorage load failed:', error);
            return defaultValue;
        }
    }
    
    // App Information
    getAppInfo() {
        return {
            version: this.version,
            build_date: '2024-09-10',
            features: [
                'offline_support',
                'pwa_installable',
                'responsive_design',
                'accessibility_optimized',
                'troubleshooting_engine',
                'emergency_contacts'
            ],
            browser: this.getBrowserInfo(),
            device: this.getDeviceInfo()
        };
    }
    
    getBrowserInfo() {
        const ua = navigator.userAgent;
        
        if (ua.includes('Chrome')) return 'Chrome';
        if (ua.includes('Firefox')) return 'Firefox';
        if (ua.includes('Safari') && !ua.includes('Chrome')) return 'Safari';
        if (ua.includes('Edge')) return 'Edge';
        
        return 'Unknown';
    }
    
    getDeviceInfo() {
        const ua = navigator.userAgent;
        
        if (/Mobile|Android|iPhone/.test(ua)) return 'Mobile';
        if (/iPad|Tablet/.test(ua)) return 'Tablet';
        
        return 'Desktop';
    }
}

// Initialize App
let truckshopApp;

document.addEventListener('DOMContentLoaded', () => {
    truckshopApp = new TruckshopApp();
    
    // Setup initial viewport
    truckshopApp.handleResize();
    
    // Setup error handling
    truckshopApp.setupErrorHandling();
    
    // Global app reference
    window.truckshopApp = truckshopApp;
});
