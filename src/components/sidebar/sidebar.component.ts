import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Article } from '../../services/article.service';

@Component({
  selector: 'app-sidebar',
  template: `
    <div class="bg-white p-6 rounded-lg shadow-md sticky top-24">
      <h3 class="text-xl font-bold text-slate-800 border-b pb-2 mb-4">{{ title() }}</h3>
      <ul class="space-y-4">
        @for (article of articles(); track article.slug) {
          <li>
            <a [routerLink]="['/article', article.slug]" class="font-semibold text-slate-700 hover:text-blue-600 transition-colors block">{{ article.title }}</a>
            <p class="text-sm text-slate-500">{{ article.category }}</p>
          </li>
        }
      </ul>
      <div class="mt-6 bg-blue-50 border border-blue-200 p-4 rounded-md">
        <p class="font-bold text-blue-800">Check the best deals!</p>
        <p class="text-sm text-blue-700 mt-1">Visit risij.co.za for the latest supermarket deals updated every week.</p>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterLink]
})
export class SidebarComponent {
  articles = input.required<Article[]>();
  title = input<string>('Sidebar');
}
