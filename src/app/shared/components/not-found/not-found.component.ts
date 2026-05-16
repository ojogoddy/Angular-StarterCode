import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="not-found">
      <div class="not-found__content">
        <span class="not-found__code">404</span>
        <h1 class="not-found__title">Page Not Found</h1>
        <p class="not-found__message">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <a routerLink="/" class="not-found__link"> ← Back to Home </a>
      </div>
    </div>
  `,
  styles: [
    `
      .not-found {
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 100vh;
        padding: var(--space-4, 1rem);
        background: var(--bg-primary, #fff);
      }

      .not-found__content {
        text-align: center;
        max-width: 480px;
      }

      .not-found__code {
        display: block;
        font-size: 8rem;
        font-weight: 700;
        line-height: 1;
        background: linear-gradient(
          135deg,
          var(--color-primary-500, #3366cc) 0%,
          var(--color-primary-300, #6699ff) 100%
        );
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        margin-bottom: var(--space-4, 1rem);
      }

      .not-found__title {
        font-size: var(--font-size-3xl, 1.875rem);
        font-weight: var(--font-weight-bold, 700);
        color: var(--text-primary, #1a1a2e);
        margin-bottom: var(--space-3, 0.75rem);
      }

      .not-found__message {
        font-size: var(--font-size-lg, 1.125rem);
        color: var(--text-secondary, #666);
        margin-bottom: var(--space-8, 2rem);
      }

      .not-found__link {
        display: inline-block;
        padding: var(--space-3, 0.75rem) var(--space-6, 1.5rem);
        background: var(--color-primary-500, #3366cc);
        color: #fff;
        border-radius: var(--radius-lg, 0.75rem);
        text-decoration: none;
        font-weight: var(--font-weight-medium, 500);
        transition:
          background var(--transition-fast, 150ms ease),
          transform var(--transition-fast, 150ms ease);

        &:hover {
          background: var(--color-primary-600, #2952a3);
          transform: translateY(-1px);
        }

        &:active {
          transform: translateY(0);
        }
      }
    `,
  ],
})
export class NotFoundComponent {}
