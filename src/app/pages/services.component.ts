import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Service {
  id: number;
  name: string;
  category: string;
  description: string;
  price: string;
  duration: string;
  details: string[];
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Hero Section -->
    <section class="bg-[#1a0a0a] pt-32 pb-16 text-center">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-5xl md:text-6xl font-serif font-bold text-white mb-6">
          Our Services
        </h1>
        <p class="text-xl text-gray-300">
          Crafted for every hair type and style preference
        </p>
      </div>
    </section>

    <!-- Services by Category -->
    <section class="bg-[#f5f0e8] py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Haircuts Category -->
        <div class="mb-20">
          <h2 class="text-3xl md:text-4xl font-serif font-bold text-[#1a0a0a] mb-8 pb-4 border-b-2 border-[#c9a96e]">
            Haircuts
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div
              *ngFor="let service of haircutServices"
              class="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 p-8 border-l-4 border-[#c9a96e]"
            >
              <div class="flex justify-between items-start mb-4">
                <h3 class="text-2xl font-serif font-bold text-[#1a0a0a]">{{ service.name }}</h3>
                <span class="text-[#c9a96e] font-bold text-xl">{{ service.price }}</span>
              </div>
              <p class="text-gray-600 mb-4">{{ service.description }}</p>
              <p class="text-sm text-gray-500 mb-4">⏱️ Duration: {{ service.duration }}</p>
              <ul class="space-y-2 text-gray-700 text-sm">
                <li *ngFor="let detail of service.details" class="flex items-start">
                  <span class="text-[#c9a96e] mr-3 font-bold">✓</span>
                  <span>{{ detail }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Colour Category -->
        <div class="mb-20">
          <h2 class="text-3xl md:text-4xl font-serif font-bold text-[#1a0a0a] mb-8 pb-4 border-b-2 border-[#c9a96e]">
            Colour
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div
              *ngFor="let service of colourServices"
              class="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 p-8 border-l-4 border-[#c9a96e]"
            >
              <div class="flex justify-between items-start mb-4">
                <h3 class="text-2xl font-serif font-bold text-[#1a0a0a]">{{ service.name }}</h3>
                <span class="text-[#c9a96e] font-bold text-xl">{{ service.price }}</span>
              </div>
              <p class="text-gray-600 mb-4">{{ service.description }}</p>
              <p class="text-sm text-gray-500 mb-4">⏱️ Duration: {{ service.duration }}</p>
              <ul class="space-y-2 text-gray-700 text-sm">
                <li *ngFor="let detail of service.details" class="flex items-start">
                  <span class="text-[#c9a96e] mr-3 font-bold">✓</span>
                  <span>{{ detail }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Treatments Category -->
        <div>
          <h2 class="text-3xl md:text-4xl font-serif font-bold text-[#1a0a0a] mb-8 pb-4 border-b-2 border-[#c9a96e]">
            Treatments
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div
              *ngFor="let service of treatmentServices"
              class="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 p-8 border-l-4 border-[#c9a96e]"
            >
              <div class="flex justify-between items-start mb-4">
                <h3 class="text-2xl font-serif font-bold text-[#1a0a0a]">{{ service.name }}</h3>
                <span class="text-[#c9a96e] font-bold text-xl">{{ service.price }}</span>
              </div>
              <p class="text-gray-600 mb-4">{{ service.description }}</p>
              <p class="text-sm text-gray-500 mb-4">⏱️ Duration: {{ service.duration }}</p>
              <ul class="space-y-2 text-gray-700 text-sm">
                <li *ngFor="let detail of service.details" class="flex items-start">
                  <span class="text-[#c9a96e] mr-3 font-bold">✓</span>
                  <span>{{ detail }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="bg-[#1a0a0a] py-16">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
          Didn't find what you're looking for?
        </h2>
        <p class="text-gray-300 mb-8">Contact us for custom packages and special requests</p>
        <a
          href="https://wa.me/27123456789?text=Hi%20I'd%20like%20to%20inquire%20about%20custom%20packages%20at%20Kutana%20Salon"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-block px-8 py-3 bg-[#c9a96e] text-[#1a0a0a] rounded-full font-semibold hover:bg-[#b89968] transition-all duration-300"
        >
          Chat on WhatsApp
        </a>
      </div>
    </section>
  `,
  styles: []
})
export class ServicesComponent {
  haircutServices: Service[] = [
    {
      id: 1,
      name: 'Classic Fade',
      category: 'Haircuts',
      description: 'Precision fade with clean lines and sharp edges',
      price: 'R250',
      duration: '45 mins',
      details: ['Professional consultation', 'Customized fade', 'Hot towel finish', 'Line up included']
    },
    {
      id: 2,
      name: 'Locs Retwist',
      category: 'Haircuts',
      description: 'Professional retwisting and maintenance for locs',
      price: 'R400',
      duration: '2-3 hours',
      details: ['Scalp massage', 'Loc tightening', 'Splitting removal', 'Natural oil treatment']
    },
    {
      id: 3,
      name: 'Braids & Cornrows',
      category: 'Haircuts',
      description: 'Intricate braiding with precision and creativity',
      price: 'R500',
      duration: '2-4 hours',
      details: ['Custom design consultation', 'Protective styling', 'Scalp care', 'Duration based on complexity']
    },
    {
      id: 4,
      name: 'Twist Out Styling',
      category: 'Haircuts',
      description: 'Creating beautiful texture and volume with twists',
      price: 'R300',
      duration: '1.5 hours',
      details: ['Product included', 'Heat styling optional', 'Styling tips', 'Long-lasting results']
    }
  ];

  colourServices: Service[] = [
    {
      id: 5,
      name: 'Full Head Colour',
      category: 'Colour',
      description: 'Complete color transformation with premium dyes',
      price: 'R600',
      duration: '2-3 hours',
      details: ['Patch test included', 'Color consultation', 'Hair strength assessment', 'Color protection']
    },
    {
      id: 6,
      name: 'Highlights & Lowlights',
      category: 'Colour',
      description: 'Dimensional color for depth and radiance',
      price: 'R550',
      duration: '2.5 hours',
      details: ['Strategic placement', 'Blending expertise', 'Customized shades', 'Deep conditioning']
    },
    {
      id: 7,
      name: 'Roots Touch-up',
      category: 'Colour',
      description: 'Quick refresh for root regrowth',
      price: 'R400',
      duration: '1 hour',
      details: ['Root targeting', 'Blend with existing color', 'Quick service', 'Maintenance care']
    },
    {
      id: 8,
      name: 'Balayage',
      category: 'Colour',
      description: 'Hand-painted, natural-looking highlights',
      price: 'R650',
      duration: '3 hours',
      details: ['Freehand technique', 'Sun-kissed effect', 'Low maintenance', 'Personalized placement']
    }
  ];

  treatmentServices: Service[] = [
    {
      id: 9,
      name: 'Deep Moisture Treatment',
      category: 'Treatments',
      description: 'Intensive hydration for dry, damaged hair',
      price: 'R350',
      duration: '1 hour',
      details: ['Scalp to tip treatment', 'Steam therapy', 'Hair masks', 'Shine enhancement']
    },
    {
      id: 10,
      name: 'Protein Treatment',
      category: 'Treatments',
      description: 'Strengthening treatment for weak, brittle hair',
      price: 'R400',
      duration: '1.5 hours',
      details: ['Protein infusion', 'Damage repair', 'Elasticity boost', 'Breakage prevention']
    },
    {
      id: 11,
      name: 'Natural Oil Massage',
      category: 'Treatments',
      description: 'Relaxing scalp massage with organic oils',
      price: 'R250',
      duration: '45 mins',
      details: ['Scalp stimulation', 'Premium oils', 'Tension relief', 'Hair growth promotion']
    },
    {
      id: 12,
      name: 'Keratin Smoothing',
      category: 'Treatments',
      description: 'Semi-permanent frizz control treatment',
      price: 'R700',
      duration: '3 hours',
      details: ['Frizz elimination', 'Smoothing formula', 'Shine boost', '4-6 week results']
    }
  ];
}
