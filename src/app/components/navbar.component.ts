import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav
      class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      [ngClass]="isScrolled() ? 'bg-[#1a0a0a] shadow-lg' : 'bg-transparent'"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-20">
          <!-- Logo -->
          <div class="flex-shrink-0">
            <a routerLink="/" class="text-white text-3xl font-serif font-bold">
              Kutana
            </a>
          </div>

          <!-- Mobile menu button -->
          <button
            (click)="toggleMenu()"
            class="md:hidden inline-flex items-center justify-center p-2 rounded-md text-[#c9a96e] hover:text-white transition"
          >
            <svg
              class="h-6 w-6"
              [ngClass]="{ hidden: isMenuOpen() }"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg
              class="h-6 w-6"
              [ngClass]="{ hidden: !isMenuOpen() }"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <!-- Desktop menu -->
          <div class="hidden md:flex items-center space-x-8">
            <a
              routerLink="/"
              routerLinkActive="text-[#c9a96e]"
              [routerLinkActiveOptions]="{ exact: true }"
              class="text-white hover:text-[#c9a96e] transition duration-200"
            >
              Home
            </a>
            <a
              routerLink="/services"
              routerLinkActive="text-[#c9a96e]"
              class="text-white hover:text-[#c9a96e] transition duration-200"
            >
              Services
            </a>
            <a
              routerLink="/gallery"
              routerLinkActive="text-[#c9a96e]"
              class="text-white hover:text-[#c9a96e] transition duration-200"
            >
              Gallery
            </a>
            <a
              routerLink="/about"
              routerLinkActive="text-[#c9a96e]"
              class="text-white hover:text-[#c9a96e] transition duration-200"
            >
              About
            </a>
            <a
              routerLink="/contact"
              routerLinkActive="text-[#c9a96e]"
              class="px-6 py-2 bg-[#c9a96e] text-[#1a0a0a] rounded-full font-semibold hover:bg-[#b89968] transition duration-200"
            >
              Book Now
            </a>
          </div>
        </div>

        <!-- Mobile menu -->
        <div [ngClass]="{ hidden: !isMenuOpen() }" class="md:hidden pb-4">
          <a
            routerLink="/"
            (click)="closeMenu()"
            class="block px-3 py-2 text-white hover:text-[#c9a96e] transition"
          >
            Home
          </a>
          <a
            routerLink="/services"
            (click)="closeMenu()"
            class="block px-3 py-2 text-white hover:text-[#c9a96e] transition"
          >
            Services
          </a>
          <a
            routerLink="/gallery"
            (click)="closeMenu()"
            class="block px-3 py-2 text-white hover:text-[#c9a96e] transition"
          >
            Gallery
          </a>
          <a
            routerLink="/about"
            (click)="closeMenu()"
            class="block px-3 py-2 text-white hover:text-[#c9a96e] transition"
          >
            About
          </a>
          <a
            routerLink="/contact"
            (click)="closeMenu()"
            class="block px-3 py-2 text-[#c9a96e] hover:text-[#b89968] font-semibold transition"
          >
            Book Now
          </a>
        </div>
      </div>
    </nav>
  `,
  styles: []
})
export class NavbarComponent {
  isScrolled = signal(false);
  isMenuOpen = signal(false);

  @HostListener('window:scroll')
  onScroll() {
    this.isScrolled.set(window.scrollY > 50);
  }

  toggleMenu() {
    this.isMenuOpen.update(v => !v);
  }

  closeMenu() {
    this.isMenuOpen.set(false);
  }
}
