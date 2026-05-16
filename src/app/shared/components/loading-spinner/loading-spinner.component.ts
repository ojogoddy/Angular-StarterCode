import { Component } from '@angular/core';

@Component({
  selector: 'app-loading-spinner',
  standalone: true,
  template: `
    <div class="spinner-overlay">
      <div class="spinner">
        <div class="spinner-ring"></div>
        <div class="spinner-ring"></div>
        <div class="spinner-ring"></div>
      </div>
    </div>
  `,
  styles: [
    `
      .spinner-overlay {
        position: fixed;
        inset: 0;
        z-index: var(--z-overlay, 300);
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--surface-overlay, rgba(0, 0, 0, 0.5));
        backdrop-filter: blur(2px);
      }

      .spinner {
        position: relative;
        width: 48px;
        height: 48px;
      }

      .spinner-ring {
        position: absolute;
        inset: 0;
        border: 3px solid transparent;
        border-top-color: var(--color-primary-500, hsl(225, 75%, 50%));
        border-radius: 50%;
        animation: spin 1s cubic-bezier(0.68, -0.55, 0.27, 1.55) infinite;
      }

      .spinner-ring:nth-child(2) {
        inset: 6px;
        border-top-color: var(--color-primary-300, hsl(225, 85%, 74%));
        animation-delay: 0.15s;
        animation-direction: reverse;
      }

      .spinner-ring:nth-child(3) {
        inset: 12px;
        border-top-color: var(--color-primary-100, hsl(225, 95%, 93%));
        animation-delay: 0.3s;
      }

      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
    `,
  ],
})
export class LoadingSpinnerComponent {}
