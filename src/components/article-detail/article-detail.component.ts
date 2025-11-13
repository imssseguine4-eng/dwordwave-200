import { Component, inject, computed, ChangeDetectionStrategy, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Article, ArticleService } from '../../services/article.service';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-article-detail',
  templateUrl: './article-detail.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterLink, SidebarComponent]
})
export class ArticleDetailComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private articleService = inject(ArticleService);

  // FIX: Refactored component to use `toSignal` for reactive route parameters and `effect` for side-effects.
  // This improves signal-based architecture, fixes a memory leak from an unmanaged subscription, and removes redundant logic.
  private params = toSignal(this.route.paramMap);
  slug = computed(() => this.params()?.get('slug') ?? null);
  
  article = computed(() => {
    const currentSlug = this.slug();
    if (currentSlug) {
      return this.articleService.getArticleBySlug(currentSlug);
    }
    return null;
  });

  recentArticles = computed(() => {
    const currentArticleSlug = this.slug();
    return this.articleService.getRecentArticles(4).filter(a => a.slug !== currentArticleSlug).slice(0,3);
  });

  constructor() {
    // Effect to scroll to top when the slug changes (on navigation)
    effect(() => {
      this.slug(); // establish dependency
      window.scrollTo(0, 0);
    });

    // Effect to handle navigation if an article is not found
    effect(() => {
      if (this.slug() && this.article() === undefined) {
        this.router.navigate(['/404']);
      }
    });
  }
}
