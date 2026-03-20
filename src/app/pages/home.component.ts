import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <!-- Hero Section -->
    <section class="bg-[#1a0a0a] min-h-screen flex items-center justify-center pt-20 pb-20 relative overflow-hidden">
      <!-- Decorative elements -->
      <div class="absolute top-0 right-0 w-96 h-96 bg-[#c9a96e] opacity-5 rounded-full blur-3xl"></div>
      <div class="absolute bottom-0 left-0 w-96 h-96 bg-[#c9a96e] opacity-5 rounded-full blur-3xl"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <!-- Main Heading -->
        <h1 class="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
          Kutana Salon
        </h1>
        <p class="text-xl md:text-2xl text-[#c9a96e] mb-12 font-light tracking-wide">
          Where style meets precision
        </p>
        <p class="text-lg text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
          Experience premium afro hair styling in Cape Town's most sophisticated salon. From precision cuts to vibrant colors and deep treatments, we celebrate your natural beauty.
        </p>

        <!-- CTA Button -->
        <a
          routerLink="/contact"
          class="inline-block px-10 py-4 bg-[#c9a96e] text-[#1a0a0a] rounded-full font-semibold text-lg hover:bg-[#b89968] hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
        >
          Book Your Appointment
        </a>
      </div>
    </section>

    <!-- Services Snapshot -->
    <section class="bg-[#f5f0e8] py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-4xl md:text-5xl font-serif font-bold text-[#1a0a0a] text-center mb-4">
          Our Services
        </h2>
        <p class="text-center text-gray-600 mb-16 text-lg">
          Discover our range of premium hair services
        </p>

        <!-- Service Cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Card 1: Haircuts -->
          <div
            class="bg-white rounded-lg shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden group cursor-pointer transform hover:-translate-y-2"
          >
            <div class="h-48 relative overflow-hidden bg-gray-300">
              <img
                src="/assets/images/services/haircut.jpg"  
                alt="Haircuts service"
                class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div class="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
            </div>
            <div class="p-8">
              <h3 class="text-2xl font-serif font-bold text-[#1a0a0a] mb-3">Haircuts</h3>
              <p class="text-gray-600 mb-6">
                Precision cuts tailored to your unique face shape and hair texture. From classic fades to bold creative styles.
              </p>
              <p class="text-[#c9a96e] font-semibold text-lg">From R250</p>
            </div>
          </div>

          <!-- Card 2: Colour -->
          <div
            class="bg-white rounded-lg shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden group cursor-pointer transform hover:-translate-y-2"
          >
            <div class="h-48 relative overflow-hidden bg-gray-300">
              <img
                src="assets/images/services/coloring.jpg"
                alt="Colour service"
                class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div class="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
            </div>
            <div class="p-8">
              <h3 class="text-2xl font-serif font-bold text-[#1a0a0a] mb-3">Colour</h3>
              <p class="text-gray-600 mb-6">
                Vibrant, rich colors that complement your complexion. Expert application for lasting results without damage.
              </p>
              <p class="text-[#c9a96e] font-semibold text-lg">From R400</p>
            </div>
          </div>

          <!-- Card 3: Treatments -->
          <div
            class="bg-white rounded-lg shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden group cursor-pointer transform hover:-translate-y-2"
          >
            <div class="h-48 relative overflow-hidden bg-gray-300">
              <img
                src="assets/images/services/treatment.jpg"
                alt="Treatments service"
                class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div class="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
            </div>
            <div class="p-8">
              <h3 class="text-2xl font-serif font-bold text-[#1a0a0a] mb-3">Treatments</h3>
              <p class="text-gray-600 mb-6">
                Deep moisturizing and protein treatments to restore health and shine. Perfect for all hair types.
              </p>
              <p class="text-[#c9a96e] font-semibold text-lg">From R350</p>
            </div>
          </div>
        </div>

        <!-- View All Services Button -->
        <div class="text-center mt-12">
          <a
            routerLink="/services"
            class="inline-block px-8 py-3 bg-[#1a0a0a] text-white rounded-full font-semibold hover:bg-[#2a1a1a] transition-all duration-300"
          >
            View All Services
          </a>
        </div>
      </div>
    </section>

    <!-- Gallery Preview -->
    <section class="bg-[#1a0a0a] py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-4xl md:text-5xl font-serif font-bold text-white text-center mb-4">
          Featured Gallery
        </h2>
        <p class="text-center text-gray-400 mb-16 text-lg">
          See the artistry behind every style
        </p>

        <!-- Gallery Grid Preview -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="h-80 bg-gradient-to-br from-[#c9a96e] to-[#a68659] rounded-lg overflow-hidden group cursor-pointer">
            <div class="w-full h-full bg-gray-700 flex items-center justify-center group-hover:bg-gray-600 transition-colors duration-300">
              <span class="text-white text-center">
                <p class="text-4xl mb-2">📸</p>
                <p>Gallery Preview</p>
              </span>
            </div>
          </div>
          <div class="h-80 bg-gradient-to-br from-[#c9a96e] to-[#a68659] rounded-lg overflow-hidden group cursor-pointer">
            <div class="w-full h-full bg-gray-700 flex items-center justify-center group-hover:bg-gray-600 transition-colors duration-300">
              <span class="text-white text-center">
                <p class="text-4xl mb-2">✨</p>
                <p>Before & After</p>
              </span>
            </div>
          </div>
          <div class="h-80 bg-gradient-to-br from-[#c9a96e] to-[#a68659] rounded-lg overflow-hidden group cursor-pointer">
            <div class="w-full h-full bg-gray-700 flex items-center justify-center group-hover:bg-gray-600 transition-colors duration-300">
              <span class="text-white text-center">
                <p class="text-4xl mb-2">💄</p>
                <p>Salon Vibes</p>
              </span>
            </div>
          </div>
        </div>

        <!-- Explore Gallery Button -->
        <div class="text-center mt-12">
          <a
            routerLink="/gallery"
            class="inline-block px-8 py-3 bg-[#c9a96e] text-[#1a0a0a] rounded-full font-semibold hover:bg-[#b89968] transition-all duration-300"
          >
            Explore Full Gallery
          </a>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="bg-[#c9a96e] py-20">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-4xl md:text-5xl font-serif font-bold text-[#1a0a0a] mb-6">
          Ready for Your Transformation?
        </h2>
        <p class="text-lg text-[#1a0a0a] mb-8 opacity-90">
          Our expert stylists are ready to bring your vision to life. Book your appointment today and experience the Kutana difference.
        </p>
        <a
          routerLink="/contact"
          class="inline-block px-10 py-4 bg-[#1a0a0a] text-[#c9a96e] rounded-full font-semibold text-lg hover:bg-[#2a1a1a] hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
        >
          Schedule Now
        </a>
      </div>
    </section>
  `,
  styles: []
})
export class HomeComponent {}
