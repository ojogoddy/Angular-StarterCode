import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  readonly features = [
    {
      icon: '🏗️',
      title: 'Scalable Architecture',
      description:
        'Core / Shared / Features folder structure with barrel exports and path aliases.',
    },
    {
      icon: '🔐',
      title: 'Auth Ready',
      description:
        'JWT interceptor, auth guard, and signal-based auth service — just add your API.',
    },
    {
      icon: '⚡',
      title: 'Angular Signals',
      description:
        'Reactive state management using modern Angular Signals — no external libraries needed.',
    },
    {
      icon: '🎨',
      title: 'Design Tokens',
      description: 'CSS custom properties for colors, spacing, typography, and dark mode support.',
    },
    {
      icon: '🛡️',
      title: 'Strict TypeScript',
      description: 'Full strict mode with Angular strict templates for maximum type safety.',
    },
    {
      icon: '📦',
      title: 'Lazy Loading',
      description: 'Route-based code splitting with lazy-loaded feature modules out of the box.',
    },
  ];
}
