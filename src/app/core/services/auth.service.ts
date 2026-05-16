import { Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { StorageService } from './storage.service';
import { User, AuthResponse, LoginCredentials } from '../models/user.model';

const TOKEN_KEY = 'auth_access_token';
const REFRESH_TOKEN_KEY = 'auth_refresh_token';
const USER_KEY = 'auth_user';

/**
 * Authentication state management using Angular Signals.
 *
 * Provides reactive auth state, token management, and navigation.
 * Replace the stub methods with real API calls in your project.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly _currentUser = signal<User | null>(null);
  private readonly _token = signal<string | null>(null);

  /** The currently authenticated user (reactive). */
  readonly currentUser = this._currentUser.asReadonly();

  /** Whether the user is authenticated (reactive). */
  readonly isAuthenticated = computed(() => !!this._token());

  /** The current user's display name (reactive). */
  readonly displayName = computed(() => {
    const user = this._currentUser();
    return user ? `${user.firstName} ${user.lastName}` : '';
  });

  constructor(
    private readonly storage: StorageService,
    private readonly router: Router,
  ) {
    this._restoreSession();
  }

  /**
   * Get the current access token (for use in interceptors).
   */
  getToken(): string | null {
    return this._token();
  }

  /**
   * Login — replace with actual HTTP call to your backend.
   */
  login(credentials: LoginCredentials): void {
    // TODO: Replace with actual API call
    // this.http.post<AuthResponse>('/auth/login', credentials).subscribe(...)
    console.warn('[AuthService] login() is a stub. Implement your API call.', credentials);
  }

  /**
   * Process a successful auth response from the backend.
   */
  handleAuthSuccess(response: AuthResponse): void {
    this._token.set(response.accessToken);
    this._currentUser.set(response.user);

    this.storage.setString(TOKEN_KEY, response.accessToken);
    this.storage.setString(REFRESH_TOKEN_KEY, response.refreshToken);
    this.storage.set(USER_KEY, response.user);
  }

  /**
   * Logout — clear all auth state and redirect to login.
   */
  logout(): void {
    this._token.set(null);
    this._currentUser.set(null);

    this.storage.remove(TOKEN_KEY);
    this.storage.remove(REFRESH_TOKEN_KEY);
    this.storage.remove(USER_KEY);

    this.router.navigate(['/']);
  }

  /**
   * Restore session from storage on app startup.
   */
  private _restoreSession(): void {
    const token = this.storage.getString(TOKEN_KEY);
    const user = this.storage.get<User>(USER_KEY);

    if (token && user) {
      this._token.set(token);
      this._currentUser.set(user);
    }
  }
}
