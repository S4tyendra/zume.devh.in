// IndexedDB utility functions for local data storage

const DB_NAME = 'ZumeDB';
const DB_VERSION = 1;
const PROFILE_STORE = 'profileData';

class IndexedDBManager {
    constructor() {
        this.db = null;
    }

    async init() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(DB_NAME, DB_VERSION);

            request.onerror = () => {
                reject(new Error('Failed to open IndexedDB'));
            };

            request.onsuccess = (event) => {
                this.db = event.target.result;
                resolve(this.db);
            };

            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                
                // Create profile data store if it doesn't exist
                if (!db.objectStoreNames.contains(PROFILE_STORE)) {
                    const store = db.createObjectStore(PROFILE_STORE, { keyPath: 'id' });
                    store.createIndex('lastUpdated', 'lastUpdated', { unique: false });
                }
            };
        });
    }

    async requestPersistentStorage() {
        try {
            // Check if storage is already persistent
            if (navigator.storage && navigator.storage.persisted) {
                const isPersistent = await navigator.storage.persisted();
                if (isPersistent) {
                    return { success: true, alreadyGranted: true };
                }
            }

            // Request persistent storage
            if (navigator.storage && navigator.storage.persist) {
                const granted = await navigator.storage.persist();
                return { 
                    success: granted, 
                    alreadyGranted: false,
                    message: granted ? 'Persistent storage granted' : 'Persistent storage denied'
                };
            }

            return { 
                success: false, 
                error: 'Persistent storage not supported by browser' 
            };
        } catch (error) {
            return { 
                success: false, 
                error: error.message 
            };
        }
    }

    async getStorageEstimate() {
        try {
            if (navigator.storage && navigator.storage.estimate) {
                const estimate = await navigator.storage.estimate();
                return {
                    success: true,
                    quota: estimate.quota,
                    usage: estimate.usage,
                    available: estimate.quota - estimate.usage,
                    quotaFormatted: this.formatBytes(estimate.quota),
                    usageFormatted: this.formatBytes(estimate.usage),
                    availableFormatted: this.formatBytes(estimate.quota - estimate.usage)
                };
            }
            return { success: false, error: 'Storage estimate not supported' };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    formatBytes(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    async saveProfileData(data) {
        if (!this.db) {
            await this.init();
        }

        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([PROFILE_STORE], 'readwrite');
            const store = transaction.objectStore(PROFILE_STORE);

            const profileData = {
                id: 'main',
                ...data,
                lastUpdated: Date.now()
            };

            const request = store.put(profileData);

            request.onsuccess = () => {
                resolve({ success: true, data: profileData });
            };

            request.onerror = () => {
                reject(new Error('Failed to save profile data'));
            };
        });
    }

    async getProfileData() {
        if (!this.db) {
            await this.init();
        }

        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([PROFILE_STORE], 'readonly');
            const store = transaction.objectStore(PROFILE_STORE);
            const request = store.get('main');

            request.onsuccess = (event) => {
                const result = event.target.result;
                if (result) {
                    resolve({ success: true, data: result });
                } else {
                    resolve({ success: false, error: 'No profile data found' });
                }
            };

            request.onerror = () => {
                reject(new Error('Failed to get profile data'));
            };
        });
    }

    async clearProfileData() {
        if (!this.db) {
            await this.init();
        }

        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([PROFILE_STORE], 'readwrite');
            const store = transaction.objectStore(PROFILE_STORE);
            const request = store.clear();

            request.onsuccess = () => {
                resolve({ success: true });
            };

            request.onerror = () => {
                reject(new Error('Failed to clear profile data'));
            };
        });
    }

    async deleteDatabase() {
        if (this.db) {
            this.db.close();
            this.db = null;
        }

        return new Promise((resolve, reject) => {
            const request = indexedDB.deleteDatabase(DB_NAME);

            request.onsuccess = () => {
                resolve({ success: true });
            };

            request.onerror = () => {
                reject(new Error('Failed to delete database'));
            };
        });
    }
}

// Create singleton instance
const dbManager = new IndexedDBManager();

export default dbManager;

// Export individual functions for convenience
export const initDB = () => dbManager.init();
export const requestPersistentStorage = () => dbManager.requestPersistentStorage();
export const getStorageEstimate = () => dbManager.getStorageEstimate();
export const saveProfileData = (data) => dbManager.saveProfileData(data);
export const getProfileData = () => dbManager.getProfileData();
export const clearProfileData = () => dbManager.clearProfileData();
export const deleteDatabase = () => dbManager.deleteDatabase();