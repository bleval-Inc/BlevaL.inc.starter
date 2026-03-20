import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  specialty: string;
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Hero Section -->
    <section class="bg-[#1a0a0a] pt-32 pb-16 text-center">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-5xl md:text-6xl font-serif font-bold text-white mb-6">
          About Kutana
        </h1>
        <p class="text-xl text-gray-300">
          Our story, our passion, our community
        </p>
      </div>
    </section>

    <!-- Our Story Section -->
    <section class="bg-[#f5f0e8] py-20">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-4xl md:text-5xl font-serif font-bold text-[#1a0a0a] mb-8">
          Our Story
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <p class="text-lg text-gray-700 mb-6 leading-relaxed">
              Kutana Salon was born from a passion for celebrating natural beauty and precision craftsmanship. Founded in 2019, we started with a simple mission: to be more than just a salon. We wanted to create a sanctuary where every client feels valued, heard, and transformed.
            </p>
            <p class="text-lg text-gray-700 mb-6 leading-relaxed">
              The word "Kutana" means "style" in Zulu, reflecting our deep roots in Cape Town's vibrant community. We believe that great hair is an art form, and our team of expert stylists are dedicated to bringing your vision to life.
            </p>
            <p class="text-lg text-gray-700 leading-relaxed">
              Today, Kutana is known for our unwavering commitment to quality, our use of premium African-made products, and our warm, welcoming atmosphere that feels like home.
            </p>
          </div>
          <div class="relative">
            <div class="absolute inset-0 bg-[#c9a96e] opacity-20 rounded-lg transform rotate-3"></div>
            <div class="relative rounded-lg h-96 overflow-hidden shadow-lg">
              <img
                src="assets/images/about/salon-interior.jpg"
                alt="Kutana Salon interior"
                class="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Values Section -->
    <section class="bg-[#1a0a0a] py-20">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-4xl md:text-5xl font-serif font-bold text-white text-center mb-16">
          Our Core Values
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Value 1 -->
          <div class="bg-[#2a1a1a] rounded-lg p-8 hover:shadow-2xl transition-shadow duration-300">
            <div class="text-5xl mb-4">✨</div>
            <h3 class="text-2xl font-serif font-bold text-[#c9a96e] mb-3">Excellence</h3>
            <p class="text-gray-300 leading-relaxed">
              We pursue perfection in every style, every service, and every interaction. Quality is never compromised.
            </p>
          </div>

          <!-- Value 2 -->
          <div class="bg-[#2a1a1a] rounded-lg p-8 hover:shadow-2xl transition-shadow duration-300">
            <div class="text-5xl mb-4">❤️</div>
            <h3 class="text-2xl font-serif font-bold text-[#c9a96e] mb-3">Community</h3>
            <p class="text-gray-300 leading-relaxed">
              We celebrate our Cape Town roots and build genuine relationships with every client who walks through our doors.
            </p>
          </div>

          <!-- Value 3 -->
          <div class="bg-[#2a1a1a] rounded-lg p-8 hover:shadow-2xl transition-shadow duration-300">
            <div class="text-5xl mb-4">🌿</div>
            <h3 class="text-2xl font-serif font-bold text-[#c9a96e] mb-3">Authenticity</h3>
            <p class="text-gray-300 leading-relaxed">
              We celebrate natural beauty and use ethically sourced, premium products that honor your hair.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Section -->
    <section class="bg-[#f5f0e8] py-20">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-4xl md:text-5xl font-serif font-bold text-[#1a0a0a] text-center mb-16">
          Meet Our Team
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div
            *ngFor="let member of teamMembers"
            class="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
          >
            <!-- Team Member Image -->
            <div class="h-64 bg-gray-300 flex items-center justify-center overflow-hidden">
              <img
                [src]="'assets/images/about/team.jpg'"
                [alt]="member.name"
                class="w-full h-full object-cover"
              />
            </div>
            <div class="p-6">
              <h3 class="text-xl font-serif font-bold text-[#1a0a0a] mb-1">{{ member.name }}</h3>
              <p class="text-[#c9a96e] font-semibold mb-4">{{ member.role }}</p>
              <p class="text-gray-600 mb-4">{{ member.bio }}</p>
              <div class="border-t border-gray-200 pt-4">
                <p class="text-sm text-gray-500">
                  <span class="font-semibold text-[#1a0a0a]">Specialty:</span> {{ member.specialty }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Location & Hours -->
    <section class="bg-[#1a0a0a] py-20">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-4xl md:text-5xl font-serif font-bold text-white text-center mb-16">
          Visit Us
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
          <!-- Location Info -->
          <div>
            <h3 class="text-2xl font-serif font-bold text-[#c9a96e] mb-6">Location</h3>
            <div class="mb-8">
              <p class="text-white text-lg font-semibold mb-2">Kutana Salon</p>
              <p class="text-gray-300 mb-1">123 Long Street</p>
              <p class="text-gray-300 mb-1">Cape Town, 8001</p>
              <p class="text-gray-300 mb-6">South Africa</p>
              <a
                href="https://maps.google.com/?q=Kutana+Salon+Cape+Town"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-block text-[#c9a96e] hover:text-[#b89968] font-semibold transition"
              >
                Get Directions →
              </a>
            </div>

            <h3 class="text-2xl font-serif font-bold text-[#c9a96e] mb-6">Hours of Operation</h3>
            <div class="space-y-3 text-gray-300">
              <div class="flex justify-between">
                <span>Monday - Friday:</span>
                <span class="font-semibold">9:00 AM - 6:00 PM</span>
              </div>
              <div class="flex justify-between">
                <span>Saturday:</span>
                <span class="font-semibold">10:00 AM - 4:00 PM</span>
              </div>
              <div class="flex justify-between">
                <span>Sunday:</span>
                <span class="font-semibold text-red-400">Closed</span>
              </div>
            </div>
          </div>

          <!-- Map Embed -->
          <div class="bg-gray-700 rounded-lg overflow-hidden h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3310.1234567890!2d18.4237!3d-33.9249!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzMuOTI0OSfiiJnMgCAx4oiaLeKImDDJg7g!5e0!3m2!1sen!2s!4v1234567890"
              width="100%"
              height="100%"
              style="border:0;"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact CTA -->
    <section class="bg-[#c9a96e] py-16">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl md:text-4xl font-serif font-bold text-[#1a0a0a] mb-6">
          Ready to experience premium hair care?
        </h2>
        <p class="text-lg text-[#1a0a0a] mb-8 opacity-90">
          Book your appointment with one of our expert stylists
        </p>
        <a
          href="/contact"
          class="inline-block px-8 py-3 bg-[#1a0a0a] text-[#c9a96e] rounded-full font-semibold hover:bg-[#2a1a1a] transition-all duration-300"
        >
          Schedule Appointment
        </a>
      </div>
    </section>
  `,
  styles: []
})
export class AboutComponent {
  teamMembers: TeamMember[] = [
    {
      id: 1,
      name: 'Naledi Johnson',
      role: 'Founder & Master Stylist',
      bio: 'With 15+ years of experience in hair design, Naledi brings expertise and passion to every cut and color.',
      specialty: 'Natural hair | Creative color'
    },
    {
      id: 2,
      name: 'Amara Okafor',
      role: 'Senior Stylist',
      bio: 'Amara specializes in precision cuts and transformative styling with an eye for detail.',
      specialty: 'Fades | Braiding | Treatments'
    },
    {
      id: 3,
      name: 'Zainab Hassan',
      role: 'Color Specialist',
      bio: 'Zainab is passionate about creating vibrant, rich colors that complement every client uniquely.',
      specialty: 'Hair color | Balayage | Highlights'
    },
    {
      id: 4,
      name: 'Thembi Nkosi',
      role: 'Treatment & Wellness Specialist',
      bio: 'Thembi believes in holistic hair health and uses premium organic products for treatments.',
      specialty: 'Deep conditioning | Scalp care | Locs'
    },
    {
      id: 5,
      name: 'Lerato Mokoena',
      role: 'Apprentice Stylist',
      bio: 'Lerato is dedicated to mastering the craft of hair styling with continuous learning and growth.',
      specialty: 'Braids | Twists | Styling'
    },
    {
      id: 6,
      name: 'Blessing Chukwu',
      role: 'Salon Manager',
      bio: 'Blessing ensures every client experience is warm, professional, and memorable from start to finish.',
      specialty: 'Client experience | Booking | Support'
    }
  ];
}
