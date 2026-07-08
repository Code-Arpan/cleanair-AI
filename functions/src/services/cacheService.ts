// Simple in-memory cache for the AI functions
// In production, this could be Redis or Firestore TTL documents.

const cache = new Map<string, { data: any, timestamp: number }>();

export const CacheService = {
  get: (key: string, ttlMs: number = 3600000) => {
    const item = cache.get(key);
    if (!item) return null;
    if (Date.now() - item.timestamp > ttlMs) {
      cache.delete(key);
      return null;
    }
    return item.data;
  },
  
  set: (key: string, data: any) => {
    cache.set(key, { data, timestamp: Date.now() });
  },

  clear: () => {
    cache.clear();
  }
};