import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-about',
  template: `
    <div class="bg-white p-8 rounded-lg shadow-md max-w-4xl mx-auto">
      <h1 class="text-4xl font-bold text-slate-800 mb-4">About DealScout Blog</h1>
      <div class="prose lg:prose-xl max-w-none text-slate-600">
        <p>
          Welcome to DealScout Blog, your trusted partner in navigating the world of supermarket specials. Our mission is simple: to provide clear, informative, and straightforward guides that help you save money every time you shop.
        </p>
        <p>
          We believe that saving money on groceries shouldn't be complicated. That's why we dedicate ourselves to tracking the latest offers from top retailers like Checkers, Shoprite, Pick n Pay, Woolworths, and SPAR. We analyze the catalogues and highlight the best deals so you don't have to.
        </p>
        <h2 class="text-2xl font-semibold mt-6">Our Vision</h2>
        <p>
          Our vision is to empower every shopper with the knowledge they need to make smart purchasing decisions. We aim to be the most reliable source for deal information, helping families across the country reduce their grocery bills and enjoy more of what they love.
        </p>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AboutComponent {}
