import { Injectable } from '@angular/core';

/**
 * Type-safe abstraction over browser storage.
 * Avoids direct localStorage calls scattered across the app.
 */
@Injectable({ providedIn: 'root' })
export class StorageService {
  /**
   * Retrieve a value from localStorage, parsed as JSON.
   */
  get<T>(key: string): T | null {
    try {
      const item = localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : null;
    } catch {
      console.warn(`[StorageService] Failed to parse key "${key}"`);
      return null;
    }
  }

  /**
   * Store a value in localStorage as JSON.
   */
  set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      console.warn(`[StorageService] Failed to set key "${key}"`);
    }
  }

  /**
   * Remove a single key from localStorage.
   */
  remove(key: string): void {
    localStorage.removeItem(key);
  }

  /**
   * Clear all localStorage data.
   */
  clear(): void {
    localStorage.clear();
  }

  /**
   * Check if a key exists in localStorage.
   */
  has(key: string): boolean {
    return localStorage.getItem(key) !== null;
  }

  /**
   * Retrieve a raw string value (no JSON parsing).
   */
  getString(key: string): string | null {
    return localStorage.getItem(key);
  }

  /**
   * Store a raw string value (no JSON serialization).
   */
  setString(key: string, value: string): void {
    localStorage.setItem(key, value);
  }
}
