import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-contact',
  template: `
    <div class="bg-white p-8 rounded-lg shadow-md max-w-4xl mx-auto">
      <h1 class="text-4xl font-bold text-slate-800 mb-6">Contact Us</h1>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 class="text-2xl font-semibold text-slate-700 mb-3">Get in Touch</h2>
          <p class="text-slate-600 mb-4">
            Have a question, a tip, or some feedback? We'd love to hear from you! Reach out to us via the form or contact information provided.
          </p>
          <div class="space-y-3">
            <p class="flex items-center text-slate-600">
              <span class="w-6 h-6 mr-2 text-blue-500">📧</span>
              <span>contact@dealscoutblog.com</span>
            </p>
            <p class="flex items-center text-slate-600">
              <span class="w-6 h-6 mr-2 text-blue-500">📍</span>
              <span>123 Savings Street, Cape Town, ZA</span>
            </p>
          </div>
        </div>
        <div>
          <form class="space-y-4">
            <div>
              <label for="name" class="block text-sm font-medium text-slate-700">Full Name</label>
              <input type="text" id="name" class="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500">
            </div>
            <div>
              <label for="email" class="block text-sm font-medium text-slate-700">Email Address</label>
              <input type="email" id="email" class="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500">
            </div>
            <div>
              <label for="message" class="block text-sm font-medium text-slate-700">Message</label>
              <textarea id="message" rows="4" class="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"></textarea>
            </div>
            <div>
              <button type="submit" class="w-full bg-blue-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors">
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContactComponent {}
