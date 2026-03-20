import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  image: string;
}

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Hero Section -->
    <section class="bg-[#1a0a0a] pt-32 pb-16 text-center">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-5xl md:text-6xl font-serif font-bold text-white mb-6">
          Gallery
        </h1>
        <p class="text-xl text-gray-300">
          Explore the artistry and precision of Kutana Salon
        </p>
      </div>
    </section>

    <!-- Gallery Filter Tabs -->
    <section class="bg-[#f5f0e8] py-8 sticky top-20 z-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-wrap justify-center gap-4">
          <button
            (click)="filter = 'all'"
            [ngClass]="{
              'bg-[#1a0a0a] text-[#c9a96e]': filter === 'all',
              'bg-white text-gray-700 hover:text-[#c9a96e]': filter !== 'all'
            }"
            class="px-6 py-2 rounded-full font-semibold transition-all duration-300"
          >
            All
          </button>
          <button
            (click)="filter = 'cuts'"
            [ngClass]="{
              'bg-[#1a0a0a] text-[#c9a96e]': filter === 'cuts',
              'bg-white text-gray-700 hover:text-[#c9a96e]': filter !== 'cuts'
            }"
            class="px-6 py-2 rounded-full font-semibold transition-all duration-300"
          >
            Cuts
          </button>
          <button
            (click)="filter = 'color'"
            [ngClass]="{
              'bg-[#1a0a0a] text-[#c9a96e]': filter === 'color',
              'bg-white text-gray-700 hover:text-[#c9a96e]': filter !== 'color'
            }"
            class="px-6 py-2 rounded-full font-semibold transition-all duration-300"
          >
            Color
          </button>
          <button
            (click)="filter = 'braids'"
            [ngClass]="{
              'bg-[#1a0a0a] text-[#c9a96e]': filter === 'braids',
              'bg-white text-gray-700 hover:text-[#c9a96e]': filter !== 'braids'
            }"
            class="px-6 py-2 rounded-full font-semibold transition-all duration-300"
          >
            Braids
          </button>
          <button
            (click)="filter = 'salon'"
            [ngClass]="{
              'bg-[#1a0a0a] text-[#c9a96e]': filter === 'salon',
              'bg-white text-gray-700 hover:text-[#c9a96e]': filter !== 'salon'
            }"
            class="px-6 py-2 rounded-full font-semibold transition-all duration-300"
          >
            Salon Vibes
          </button>
        </div>
      </div>
    </section>

    <!-- Masonry Gallery -->
    <section class="bg-[#1a0a0a] py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max">
          <div
            *ngFor="let item of getFilteredItems()"
            class="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 h-80"
            [style.order]="item.id"
          >
            <!-- Image -->
            <img
              [src]="item.image"
              [alt]="item.title"
              class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />

            <!-- Hover Overlay -->
            <div
              class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 flex items-end justify-start p-6"
            >
              <div class="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <h3 class="text-white font-serif text-xl mb-2">{{ item.title }}</h3>
                <p class="text-[#c9a96e] text-sm uppercase tracking-wider">{{ item.category }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div *ngIf="getFilteredItems().length === 0" class="text-center py-16">
          <p class="text-gray-400 text-lg">No items in this category yet</p>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="bg-[#c9a96e] py-16">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl md:text-4xl font-serif font-bold text-[#1a0a0a] mb-6">
          Love what you see?
        </h2>
        <p class="text-lg text-[#1a0a0a] mb-8 opacity-90">
          Get inspired and book your appointment today
        </p>
        <a
          href="https://wa.me/27123456789?text=Hi%20I'd%20like%20to%20book%20at%20Kutana%20Salon"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-block px-8 py-3 bg-[#1a0a0a] text-[#c9a96e] rounded-full font-semibold hover:bg-[#2a1a1a] transition-all duration-300"
        >
          Book Now
        </a>
      </div>
    </section>
  `,
  styles: []
})
export class GalleryComponent {
  filter = 'all';

  galleryItems: GalleryItem[] = [
    { id: 1, title: 'Precision Fade', category: 'cuts', image: 'assets/images/gallery/cuts/cut-1.jpg' },
    { id: 2, title: 'Bold Cherry Red', category: 'color', image: 'assets/images/gallery/color/color-1.jpg' },
    { id: 3, title: 'Signature Braids', category: 'braids', image: 'assets/images/gallery/braids/braids-1.jpg' },
    { id: 4, title: 'Twisted Perfection', category: 'cuts', image: 'assets/images/gallery/cuts/cut-2.jpg' },
    { id: 5, title: 'Golden Highlights', category: 'color', image: 'assets/images/gallery/color/color-2.jpg' },
    { id: 6, title: 'Salon Entrance', category: 'salon', image: 'assets/images/gallery/salon/salon-1.jpg' },
    { id: 7, title: 'Crown Braids', category: 'braids', image: 'assets/images/gallery/braids/braids-2.jpg' },
    { id: 8, title: 'Textured Waves', category: 'cuts', image: 'assets/images/gallery/cuts/cut-3.jpg' },
    { id: 9, title: 'Sunset Balayage', category: 'color', image: 'assets/images/gallery/color/color-3.jpg' },
    { id: 10, title: 'Styling Station', category: 'salon', image: 'assets/images/gallery/salon/salon-2.jpg' },
    { id: 11, title: 'Locs & Personality', category: 'cuts', image: 'assets/images/gallery/cuts/cut-4.jpg' },
    { id: 12, title: 'Rich Burgundy', category: 'color', image: 'assets/images/gallery/color/color-4.jpg' }
  ];

  getFilteredItems(): GalleryItem[] {
    if (this.filter === 'all') {
      return this.galleryItems;
    }
    return this.galleryItems.filter(item => item.category === this.filter);
  }
}
