import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ArticleService } from '../../services/article.service';

@Component({
  selector: 'app-offers',
  template: `
    <h1 class="text-4xl font-bold text-slate-800 mb-6 border-b-2 border-blue-500 pb-2">Supermarket Offers</h1>
    <p class="text-lg text-slate-600 mb-8">
      Explore weekly specials from your favorite supermarkets. Click on a category to find articles and tips on how to get the best deals.
    </p>
    
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      @for (category of categories; track category) {
        <div class="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 text-center">
          <h2 class="text-2xl font-bold text-slate-800">{{ category }}</h2>
          <p class="text-slate-500 mt-2">Latest Deals & Specials</p>
          <a href="https://risij.co.za/" target="_blank" class="mt-4 inline-block bg-blue-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors">
            View {{ category }} Offers
          </a>
        </div>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule]
})
export class OffersComponent {
  private articleService = inject(ArticleService);
  categories: string[] = this.articleService.getCategories();
}
