import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Article, ArticleService } from '../../services/article.service';

@Component({
  selector: 'app-home',
  template: `
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div class="lg:col-span-2">
        <h1 class="text-4xl font-bold text-slate-800 mb-4">Welcome to DealScout Blog</h1>
        <p class="text-lg text-slate-600 mb-6">
          Your ultimate resource for finding the best supermarket deals and offers every week. We provide straightforward tips and guides to help you save money on your grocery shopping.
        </p>
        
        <h2 class="text-3xl font-bold text-slate-800 border-b-2 border-blue-500 pb-2 mb-6">Latest Articles</h2>
        
        <div class="space-y-8">
          @for (article of articles; track article.slug) {
            <article class="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
              <h3 class="text-2xl font-bold mb-2">
                <a [routerLink]="['/article', article.slug]" class="text-slate-800 hover:text-blue-600 transition-colors">{{ article.title }}</a>
              </h3>
              <div class="text-sm text-slate-500 mb-3">
                <span>{{ article.publishDate }}</span> | <span class="font-medium text-blue-500">{{ article.category }}</span>
              </div>
              <p class="text-slate-600 mb-4">{{ article.intro }}</p>
              <a [routerLink]="['/article', article.slug]" class="font-semibold text-blue-600 hover:text-blue-800 transition-colors">Read More &rarr;</a>
            </article>
          } @empty {
            <p>No articles found.</p>
          }
        </div>
      </div>
      
      <aside class="lg:col-span-1">
        <div class="bg-white p-6 rounded-lg shadow-md sticky top-24">
          <h3 class="text-xl font-bold text-slate-800 border-b pb-2 mb-4">Supermarket Categories</h3>
          <ul class="space-y-2">
            @for(category of categories; track category) {
               <li><a href="#" class="text-slate-600 hover:text-blue-600 transition-colors">&#x2713; {{ category }} Specials</a></li>
            }
          </ul>
          <div class="mt-6 bg-blue-50 border border-blue-200 p-4 rounded-md">
            <p class="font-bold text-blue-800">Check the best deals!</p>
            <p class="text-sm text-blue-700 mt-1">Visit risij.co.za for the latest supermarket deals updated every week.</p>
          </div>
        </div>
      </aside>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterLink]
})
export class HomeComponent {
  private articleService = inject(ArticleService);
  articles: Article[] = this.articleService.getAllArticles();
  categories: string[] = this.articleService.getCategories();
}
