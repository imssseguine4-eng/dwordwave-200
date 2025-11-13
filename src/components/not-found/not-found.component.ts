import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  template: `
    <div class="text-center py-16">
      <h1 class="text-6xl font-bold text-blue-500">404</h1>
      <p class="text-2xl font-semibold text-slate-800 mt-4">Page Not Found</p>
      <p class="text-slate-600 mt-2">Sorry, the page you are looking for does not exist.</p>
      <div class="mt-8">
        <a routerLink="/" class="bg-blue-500 text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-600 transition-colors">
          Go to Homepage
        </a>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink]
})
export class NotFoundComponent {}
