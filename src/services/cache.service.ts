import { config } from '../config/env.config';
import logger from '../config/logger.config';

interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

class CacheService {
  private cache: Map<string, CacheEntry<any>>;
  private ttl: number;

  constructor(ttl: number = config.cacheTtl) {
    this.cache = new Map();
    this.ttl = ttl;
    this.startCleanupInterval();
  }

  set<T>(key: string, data: T): void {
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
    });
    logger.debug(`Cache SET: ${key}`);
  }

  get<T>(key: string): T | null {
    const entry = this.cache.get(key);

    if (!entry) {
      logger.debug(`Cache MISS: ${key}`);
      return null;
    }

    const age = Date.now() - entry.timestamp;

    if (age > this.ttl) {
      this.cache.delete(key);
      logger.debug(`Cache EXPIRED: ${key}`);
      return null;
    }

    logger.debug(`Cache HIT: ${key}`);
    return entry.data as T;
  }

  clear(): void {
    this.cache.clear();
    logger.info('Cache cleared');
  }

  private startCleanupInterval(): void {
    setInterval(() => {
      const now = Date.now();
      let deletedCount = 0;

      this.cache.forEach((entry, key) => {
        if (now - entry.timestamp > this.ttl) {
          this.cache.delete(key);
          deletedCount++;
        }
      });

      if (deletedCount > 0) {
        logger.debug(`Cache cleanup: ${deletedCount} entries removed`);
      }
    }, this.ttl);
  }
}

export const cacheService = new CacheService();
