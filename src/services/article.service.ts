import { Injectable, signal } from '@angular/core';

export interface Article {
  slug: string;
  title: string;
  publishDate: string;
  category: string;
  intro: string;
  content: string;
}

@Injectable({ providedIn: 'root' })
export class ArticleService {
  private articles = signal<Article[]>([
    {
      slug: 'checkers-specials-this-week',
      title: 'Unlock Amazing Savings with Checkers Specials This Week',
      publishDate: '2024-07-20',
      category: 'Checkers',
      intro: 'Checkers is renowned for its wide range of quality products and innovative services. This week is no exception, with deals that cater to every household need. Let\'s dive into how you can make the most of them.',
      content: `
        <p class="mb-4">Finding the best value for your money is a weekly mission for savvy shoppers. With <a href="https://risij.co.za/checkers-specials-this-week/" class="text-blue-600 hover:underline">Checkers specials this week</a>, you get access to a curated selection of discounts across groceries, household items, and even luxury goods. From farm-fresh produce to premium cuts of meat, Checkers ensures quality without breaking the bank.</p>
        <h3 class="text-2xl font-semibold mb-2 mt-4">Maximizing Your Checkers Experience</h3>
        <p class="mb-4">One of the standout features is the Checkers Sixty60 app, which has revolutionized grocery shopping by delivering goods in about an hour. But beyond convenience, it's crucial to plan your shopping list around the <a href="https://risij.co.za/category/checkers-weekly-specials/" class="text-blue-600 hover:underline">Checkers weekly specials</a>. Platforms like risij.co.za are invaluable resources, consolidating all the latest flyers and catalogues in one place, ensuring you never miss a deal.</p>
        <h3 class="text-2xl font-semibold mb-2 mt-4">Tips for Smart Shopping</h3>
        <ul class="list-disc list-inside mb-4 pl-4">
          <li>Always check the weekly catalogue before you shop.</li>
          <li>Look for Xtra Savings deals exclusive to cardholders.</li>
          <li>Buy in-season produce for the best prices and quality.</li>
        </ul>
        <p>By staying informed and planning ahead, you can significantly reduce your grocery bill while still enjoying the high-quality products Checkers is known for.</p>
      `
    },
    {
      slug: 'shoprite-weekly-specials',
      title: 'Your Guide to Shoprite\'s Unbeatable Weekly Specials',
      publishDate: '2024-07-19',
      category: 'Shoprite',
      intro: 'Shoprite has built its brand on the promise of consistently low prices. For millions, it\'s the go-to supermarket for affordable groceries. Let\'s explore how their weekly specials make everyday life more affordable.',
      content: `
        <p class="mb-4">When it comes to stretching your budget, the <a href="https://risij.co.za/shoprite-weekly-specials/" class="text-blue-600 hover:underline">Shoprite weekly specials</a> are a game-changer. As one of Africa's largest retailers, Shoprite leverages its massive buying power to offer prices that are hard to beat. Each week, shoppers can find deep discounts on staple foods, fresh goods, and essential household items.</p>
        <p class="mb-4">To stay updated on the latest promotions, savvy shoppers visit sites like <a href="https://risij.co.za/category/shoprite-specials-this-week/" class="text-blue-600 hover:underline">Shoprite specials this week</a> to browse the digital catalogues. This allows for meticulous meal planning and budget management, ensuring you get the most out of every rand spent.</p>
        <h3 class="text-2xl font-semibold mb-2 mt-4">Why Shoprite Deals Matter</h3>
        <ul class="list-disc list-inside mb-4 pl-4">
          <li><strong>Accessibility:</strong> With stores in nearly every community, Shoprite is always within reach.</li>
          <li><strong>Variety:</strong> Their house brands offer quality alternatives at even lower prices.</li>
          <li><strong>Community Focus:</strong> Shoprite often runs community-focused promotions and bulk deals.</li>
        </ul>
        <p>By keeping a close eye on their specials, families can achieve significant savings, making Shoprite an indispensable part of their shopping routine.</p>
      `
    },
    {
      slug: 'pick-n-pay-weekly-specials',
      title: 'How to Maximize Your Savings with Pick n Pay Weekly Specials',
      publishDate: '2024-07-18',
      category: 'Pick n Pay',
      intro: 'Pick n Pay is a household name, offering a diverse range of products and a rewarding loyalty program. Understanding how to leverage their weekly specials is key to unlocking substantial savings.',
      content: `
        <p class="mb-4">The key to smart shopping at Pick n Pay lies in combining their weekly specials with the benefits of their Smart Shopper loyalty program. Every week, new <a href="https://risij.co.za/pick-n-pay-weekly-specials/" class="text-blue-600 hover:underline">Pick n Pay weekly specials</a> are released, offering discounts on everything from fresh produce to electronics. By planning your shopping around these deals, the savings quickly add up.</p>
        <p class="mb-4">Before heading to the store, it's a great habit to review the latest catalogue on a deals aggregate site. For example, checking out the <a href="https://risij.co.za/pick-and-pay-specials/" class="text-blue-600 hover:underline">Pick and Pay specials</a> online helps you create a targeted shopping list. This not only saves money but also time.</p>
        <h3 class="text-2xl font-semibold mb-2 mt-4">Smart Shopper Strategies</h3>
        <ul class="list-disc list-inside mb-4 pl-4">
          <li>Load personalized discounts from the PnP app.</li>
          <li>Switch your points to cash back directly at the till.</li>
          <li>Look for "Smart Price" deals that are exclusive to cardholders.</li>
        </ul>
        <p>By integrating these strategies with the weekly specials, you can transform your regular grocery shopping into a highly effective saving exercise.</p>
      `
    },
    {
      slug: 'woolworths-specials-this-week',
      title: 'Experience Quality for Less: Woolworths Specials This Week',
      publishDate: '2024-07-17',
      category: 'Woolworths',
      intro: 'Woolworths is synonymous with quality, sustainability, and style. While it\'s often perceived as a premium retailer, their weekly specials provide a fantastic opportunity to enjoy top-tier products at more accessible prices.',
      content: `
        <p class="mb-4">For those who prioritize quality, the <a href="https://risij.co.za/category/woolworths-specials-this-week/" class="text-blue-600 hover:underline">Woolworths specials this week</a> are an event to look forward to. These promotions often feature their famous food products, from organic vegetables and free-range poultry to decadent prepared meals and desserts. It's the perfect chance to indulge in gourmet quality without the gourmet price tag.</p>
        <p class="mb-4">Beyond food, Woolies specials extend to their fashion and home departments. Keeping an eye on the latest <a href="https://risij.co.za/woolworths-specials-this-week-za/" class="text-blue-600 hover:underline">Woolworths specials this week ZA</a> can lead to great finds on clothing, beauty products, and homeware. Their commitment to ethical sourcing means you can feel good about every purchase.</p>
        <h3 class="text-2xl font-semibold mb-2 mt-4">Getting the Most from Woolies</h3>
        <ul class="list-disc list-inside mb-4 pl-4">
          <li>Join the WRewards program for instant savings on thousands of items.</li>
          <li>Check for multi-buy offers like "3 for 2" on food items.</li>
          <li>Look out for end-of-season sales for significant markdowns on fashion.</li>
        </ul>
        <p>Shopping the specials at Woolworths allows you to enjoy a higher standard of products while managing your budget effectively.</p>
      `
    },
    {
      slug: 'spar-specials-this-week',
      title: 'Community Savings: Don\'t Miss SPAR Specials This Week',
      publishDate: '2024-07-16',
      category: 'SPAR',
      intro: 'SPAR stores are uniquely positioned as community-focused retailers. Being independently owned and operated, they tailor their offerings to local tastes, and their specials reflect this personal touch.',
      content: `
        <p class="mb-4">What makes <a href="https://risij.co.za/category/spar-specials-this-week/" class="text-blue-600 hover:underline">SPAR specials this week</a> particularly interesting is their local flavor. While there are national promotions, individual stores often have their own unique deals. This makes it worthwhile to check the catalogue for your specific neighborhood SPAR.</p>
        <p class="mb-4">From the butchery to the bakery, SPAR provides a friendly and convenient shopping experience. You can find the latest deals for your area by searching for <a href="https://risij.co.za/spar-specials-this-week-za/" class="text-blue-600 hover:underline">SPAR specials this week ZA</a>. They are perfect for daily essentials and quick top-up shops.</p>
        <h3 class="text-2xl font-semibold mb-2 mt-4">The SPAR Advantage</h3>
        <ul class="list-disc list-inside mb-4 pl-4">
          <li><strong>Convenience:</strong> Stores are located right in your neighborhood.</li>
          <li><strong>Local Touch:</strong> Products and deals are often tailored to the local community.</li>
          <li><strong>SPAR Brand:</strong> An affordable and quality private label for everyday items.</li>
        </ul>
        <p>Supporting your local SPAR means supporting a local business owner, and their weekly specials ensure you get great value in return.</p>
      `
    }
  ]);

  getAllArticles(): Article[] {
    return this.articles();
  }

  getArticleBySlug(slug: string): Article | undefined {
    return this.articles().find(a => a.slug === slug);
  }

  getRecentArticles(limit: number = 3): Article[] {
    return this.articles().slice(0, limit);
  }

  getCategories(): string[] {
    const categories = this.articles().map(a => a.category);
    // FIX: Use Array.from to ensure correct type inference from the Set, resolving the 'unknown[]' error.
    return Array.from(new Set(categories));
  }
}
