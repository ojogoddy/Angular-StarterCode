import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

/**
 * Functional HTTP interceptor that handles HTTP errors globally.
 *
 * - 401 Unauthorized → logout + redirect to home
 * - 403 Forbidden → log warning
 * - 500+ Server errors → log error
 *
 * Customize the error handling to match your UX (e.g., toast notifications).
 */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const authService = inject(AuthService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      switch (error.status) {
        case 401:
          authService.logout();
          router.navigate(['/']);
          break;

        case 403:
          console.warn('[ErrorInterceptor] 403 Forbidden:', error.url);
          // TODO: Show "Access Denied" toast/notification
          break;

        case 404:
          console.warn('[ErrorInterceptor] 404 Not Found:', error.url);
          break;

        case 0:
          console.error('[ErrorInterceptor] Network error — server may be unreachable');
          // TODO: Show "No internet connection" notification
          break;

        default:
          if (error.status >= 500) {
            console.error('[ErrorInterceptor] Server error:', error.status, error.url);
            // TODO: Show "Something went wrong" toast/notification
          }
          break;
      }

      return throwError(() => error);
    }),
  );
};
