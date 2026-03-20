import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="bg-[#1a0a0a] border-t border-[#c9a96e] border-opacity-20 py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <!-- About -->
          <div>
            <h3 class="text-[#c9a96e] font-serif text-xl font-bold mb-4">Kutana Salon</h3>
            <p class="text-gray-300 text-sm leading-relaxed">
              Premium afro salon specializing in precision cuts, color, and treatments. Where style meets precision.
            </p>
          </div>

          <!-- Quick Links -->
          <div>
            <h4 class="text-white font-semibold mb-4">Quick Links</h4>
            <ul class="space-y-2 text-gray-300 text-sm">
              <li><a href="/" class="hover:text-[#c9a96e] transition">Home</a></li>
              <li><a href="/services" class="hover:text-[#c9a96e] transition">Services</a></li>
              <li><a href="/gallery" class="hover:text-[#c9a96e] transition">Gallery</a></li>
              <li><a href="/about" class="hover:text-[#c9a96e] transition">About</a></li>
              <li><a href="/contact" class="hover:text-[#c9a96e] transition">Contact</a></li>
            </ul>
          </div>

          <!-- Hours -->
          <div>
            <h4 class="text-white font-semibold mb-4">Hours</h4>
            <ul class="space-y-2 text-gray-300 text-sm">
              <li>Mon - Fri: 9AM - 6PM</li>
              <li>Saturday: 10AM - 4PM</li>
              <li>Sunday: Closed</li>
            </ul>
          </div>

          <!-- Contact -->
          <div>
            <h4 class="text-white font-semibold mb-4">Get in Touch</h4>
            <ul class="space-y-2 text-gray-300 text-sm">
              <li><a href="tel:+27123456789" class="hover:text-[#c9a96e] transition">+27 (0) 12 345 6789</a></li>
              <li><a href="mailto:hello@kutanasalon.com" class="hover:text-[#c9a96e] transition">hello@kutanasalon.com</a></li>
              <li>Cape Town, South Africa</li>
            </ul>
          </div>
        </div>

        <!-- Divider -->
        <div class="border-t border-[#c9a96e] border-opacity-20 pt-8">
          <div class="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
            <p>&copy; 2024 Kutana Salon. All rights reserved.</p>
            <div class="flex space-x-6 mt-4 md:mt-0">
              <a href="#" class="hover:text-[#c9a96e] transition">Instagram</a>
              <a href="#" class="hover:text-[#c9a96e] transition">Facebook</a>
              <a href="#" class="hover:text-[#c9a96e] transition">Twitter</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: []
})
export class FooterComponent {}
