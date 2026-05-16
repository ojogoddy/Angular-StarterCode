import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

/**
 * List of URL patterns that should NOT receive an Authorization header.
 * Adjust as needed for your API.
 */
const PUBLIC_URLS = ['/auth/login', '/auth/register', '/auth/forgot-password'];

/**
 * Functional HTTP interceptor that attaches JWT Bearer token
 * to outgoing requests (except public routes).
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getToken();

  const isPublic = PUBLIC_URLS.some(url => req.url.includes(url));

  if (token && !isPublic) {
    const cloned = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
    return next(cloned);
  }

  return next(req);
};
