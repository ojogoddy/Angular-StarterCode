import { Injectable, signal, computed } from '@angular/core';

/**
 * App-wide loading state managed via Angular Signals.
 * Works with the LoadingInterceptor to auto-toggle during HTTP calls.
 */
@Injectable({ providedIn: 'root' })
export class LoadingService {
  private readonly _activeRequests = signal(0);

  /** Whether any HTTP request is currently in flight. */
  readonly isLoading = computed(() => this._activeRequests() > 0);

  /** Show loading state (increment active request count). */
  show(): void {
    this._activeRequests.update(count => count + 1);
  }

  /** Hide loading state (decrement active request count). */
  hide(): void {
    this._activeRequests.update(count => Math.max(0, count - 1));
  }

  /** Force reset to idle state. */
  reset(): void {
    this._activeRequests.set(0);
  }
}
