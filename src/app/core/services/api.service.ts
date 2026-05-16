import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@env/environment';

/**
 * Options for API requests.
 */
export interface RequestOptions {
  params?: Record<string, string | number | boolean>;
  headers?: Record<string, string>;
}

/**
 * Base HTTP service that wraps HttpClient with typed methods.
 *
 * All requests are relative to the `environment.apiBaseUrl`.
 * Use this instead of injecting HttpClient directly in feature services.
 */
@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly baseUrl = environment.apiBaseUrl;

  constructor(private readonly http: HttpClient) {}

  /**
   * GET request.
   */
  get<T>(path: string, options?: RequestOptions): Observable<T> {
    return this.http.get<T>(`${this.baseUrl}${path}`, this._buildOptions(options));
  }

  /**
   * POST request.
   */
  post<T>(path: string, body: unknown, options?: RequestOptions): Observable<T> {
    return this.http.post<T>(`${this.baseUrl}${path}`, body, this._buildOptions(options));
  }

  /**
   * PUT request.
   */
  put<T>(path: string, body: unknown, options?: RequestOptions): Observable<T> {
    return this.http.put<T>(`${this.baseUrl}${path}`, body, this._buildOptions(options));
  }

  /**
   * PATCH request.
   */
  patch<T>(path: string, body: unknown, options?: RequestOptions): Observable<T> {
    return this.http.patch<T>(`${this.baseUrl}${path}`, body, this._buildOptions(options));
  }

  /**
   * DELETE request.
   */
  delete<T>(path: string, options?: RequestOptions): Observable<T> {
    return this.http.delete<T>(`${this.baseUrl}${path}`, this._buildOptions(options));
  }

  /**
   * Build HttpClient options from our simplified RequestOptions.
   */
  private _buildOptions(options?: RequestOptions): { params?: HttpParams; headers?: HttpHeaders } {
    const result: { params?: HttpParams; headers?: HttpHeaders } = {};

    if (options?.params) {
      let params = new HttpParams();
      for (const [key, value] of Object.entries(options.params)) {
        params = params.set(key, String(value));
      }
      result.params = params;
    }

    if (options?.headers) {
      let headers = new HttpHeaders();
      for (const [key, value] of Object.entries(options.headers)) {
        headers = headers.set(key, value);
      }
      result.headers = headers;
    }

    return result;
  }
}
