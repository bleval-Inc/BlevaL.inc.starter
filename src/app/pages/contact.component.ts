import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FirebaseService } from '../services/firebase.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <!-- Hero Section -->
    <section class="bg-[#1a0a0a] pt-32 pb-16 text-center">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-5xl md:text-6xl font-serif font-bold text-white mb-6">
          Get in Touch
        </h1>
        <p class="text-xl text-gray-300">
          Book your appointment or send us a message
        </p>
      </div>
    </section>

    <!-- Contact Content -->
    <section class="bg-[#f5f0e8] py-20">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <!-- Contact Information -->
          <div>
            <h2 class="text-3xl md:text-4xl font-serif font-bold text-[#1a0a0a] mb-8">
              Contact Information
            </h2>

            <!-- Phone -->
            <div class="mb-8">
              <h3 class="text-xl font-semibold text-[#1a0a0a] mb-2">Phone</h3>
              <a
                href="tel:+27123456789"
                class="text-gray-700 text-lg hover:text-[#c9a96e] transition"
              >
                +27 (0) 12 345 6789
              </a>
            </div>

            <!-- Email -->
            <div class="mb-8">
              <h3 class="text-xl font-semibold text-[#1a0a0a] mb-2">Email</h3>
              <a
                href="mailto:hello@kutanasalon.com"
                class="text-gray-700 text-lg hover:text-[#c9a96e] transition"
              >
                hello@kutanasalon.com
              </a>
            </div>

            <!-- Address -->
            <div class="mb-8">
              <h3 class="text-xl font-semibold text-[#1a0a0a] mb-2">Address</h3>
              <p class="text-gray-700 text-lg">
                123 Long Street<br />
                Cape Town, 8001<br />
                South Africa
              </p>
            </div>

            <!-- Hours -->
            <div class="mb-8">
              <h3 class="text-xl font-semibold text-[#1a0a0a] mb-2">Hours</h3>
              <div class="text-gray-700 space-y-1">
                <p>Mon - Fri: 9:00 AM - 6:00 PM</p>
                <p>Saturday: 10:00 AM - 4:00 PM</p>
                <p class="text-red-600 font-semibold">Sunday: Closed</p>
              </div>
            </div>

            <!-- Social Links -->
            <div>
              <h3 class="text-xl font-semibold text-[#1a0a0a] mb-4">Follow Us</h3>
              <div class="flex gap-4">
                <a
                  href="https://wa.me/27123456789"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center justify-center w-12 h-12 bg-[#25D366] text-white rounded-full hover:bg-[#20ba5c] transition"
                  title="WhatsApp"
                >
                  <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path
                      d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.255.934l-.305.149-3.153-.828.842 3.035-.196.315a9.9 9.9 0 00-1.51 5.26c0 5.446 4.436 9.884 9.888 9.884 2.64 0 5.122-1.03 6.988-2.898 1.866-1.869 2.965-4.311 2.965-6.98 0-5.449-4.436-9.884-9.888-9.884zm8.589 18.498h-.002a11.979 11.979 0 01-8.351 3.355c-6.608 0-12-5.392-12-12 0-2.126.549-4.125 1.595-5.861L2.5 2l6.351 1.629a11.983 11.983 0 015.149-1.176c6.608 0 12 5.392 12 12 0 3.165-1.2 6.138-3.353 8.326z"
                    />
                  </svg>
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center justify-center w-12 h-12 bg-[#E1306C] text-white rounded-full hover:bg-[#c91e63] transition"
                  title="Instagram"
                >
                  <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path
                      d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm5.566 9.143c.016.296.016.592.016 1.288 0 4.165-3.174 8.963-8.963 8.963-1.78 0-3.44-.519-4.841-1.43.247.03.494.047.757.047 1.482 0 2.847-.503 3.93-1.35-1.388-.03-2.551-.934-2.954-2.19.194.03.388.061.597.061.288 0 .574-.03.842-.093-1.45-.294-2.538-1.565-2.538-3.1 0-.03 0-.061.016-.092.432.243.934.388 1.466.418-.85-.566-1.416-1.536-1.416-2.63 0-.591.157-1.14.43-1.612 1.563 1.9 3.887 3.174 6.517 3.298-.054-.279-.084-.565-.084-.852C6.848 5.92 8.768 3.995 11.132 3.995c1.275 0 2.428.533 3.237 1.388.999-.197 1.976-.564 2.84-1.07-.328 1.02-1.02 1.878-1.925 2.42.902-.093 1.776-.349 2.581-.694-.595.88-1.35 1.657-2.216 2.271z"
                    />
                  </svg>
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center justify-center w-12 h-12 bg-[#1877F2] text-white rounded-full hover:bg-[#165dd1] transition"
                  title="Facebook"
                >
                  <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <!-- Booking Form -->
          <div class="bg-white rounded-lg shadow-lg p-8">
            <h2 class="text-3xl md:text-4xl font-serif font-bold text-[#1a0a0a] mb-8">
              Book Your Appointment
            </h2>

            <!-- Success Message -->
            <div
              *ngIf="successMessage()"
              class="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg"
            >
              {{ successMessage() }}
            </div>

            <!-- Error Message -->
            <div
              *ngIf="errorMessage()"
              class="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg"
            >
              {{ errorMessage() }}
            </div>

            <form [formGroup]="bookingForm" (ngSubmit)="onSubmit()" class="space-y-6">
              <!-- Name -->
              <div>
                <label for="name" class="block text-sm font-semibold text-[#1a0a0a] mb-2">
                  Full Name *
                </label>
                <input
                  id="name"
                  type="text"
                  formControlName="name"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#c9a96e] focus:ring-2 focus:ring-[#c9a96e] focus:ring-opacity-20 transition"
                  placeholder="Your name"
                />
                <span
                  *ngIf="bookingForm.get('name')?.invalid && bookingForm.get('name')?.touched"
                  class="text-red-600 text-sm mt-1"
                >
                  Name is required
                </span>
              </div>

              <!-- Phone -->
              <div>
                <label for="phone" class="block text-sm font-semibold text-[#1a0a0a] mb-2">
                  Phone Number *
                </label>
                <input
                  id="phone"
                  type="tel"
                  formControlName="phone"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#c9a96e] focus:ring-2 focus:ring-[#c9a96e] focus:ring-opacity-20 transition"
                  placeholder="+27 (0) 12 345 6789"
                />
                <span
                  *ngIf="bookingForm.get('phone')?.invalid && bookingForm.get('phone')?.touched"
                  class="text-red-600 text-sm mt-1"
                >
                  Valid phone number is required
                </span>
              </div>

              <!-- Service -->
              <div>
                <label for="service" class="block text-sm font-semibold text-[#1a0a0a] mb-2">
                  Service Requested *
                </label>
                <select
                  id="service"
                  formControlName="service"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#c9a96e] focus:ring-2 focus:ring-[#c9a96e] focus:ring-opacity-20 transition bg-white"
                >
                  <option value="" disabled>Select a service</option>
                  <option value="haircut">Hair Cut</option>
                  <option value="color">Hair Color</option>
                  <option value="treatment">Hair Treatment</option>
                  <option value="braids">Braids & Cornrows</option>
                  <option value="locs">Locs</option>
                  <option value="other">Other</option>
                </select>
                <span
                  *ngIf="bookingForm.get('service')?.invalid && bookingForm.get('service')?.touched"
                  class="text-red-600 text-sm mt-1"
                >
                  Service selection is required
                </span>
              </div>

              <!-- Message -->
              <div>
                <label for="message" class="block text-sm font-semibold text-[#1a0a0a] mb-2">
                  Additional Notes
                </label>
                <textarea
                  id="message"
                  formControlName="message"
                  rows="4"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#c9a96e] focus:ring-2 focus:ring-[#c9a96e] focus:ring-opacity-20 transition resize-none"
                  placeholder="Tell us about your desired style or any preferences..."
                ></textarea>
              </div>

              <!-- Submit Button -->
              <button
                type="submit"
                [disabled]="isSubmitting() || bookingForm.invalid"
                class="w-full px-6 py-3 bg-[#c9a96e] text-[#1a0a0a] rounded-lg font-semibold hover:bg-[#b89968] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {{ isSubmitting() ? 'Submitting...' : 'Book Now' }}
              </button>

              <p class="text-xs text-gray-500 text-center">
                We'll get back to you within 24 hours to confirm your booking
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>

    <!-- Map Section -->
    <section class="bg-[#1a0a0a] py-20">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-3xl md:text-4xl font-serif font-bold text-white text-center mb-12">
          Find Us
        </h2>
        <div class="rounded-lg overflow-hidden shadow-2xl h-96">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3310.123456!2d18.4237!3d-33.9249!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzMuOTI0OScyNi4wiIkVTyAx4oiaLTTiiJnMgCAx4oiaLTDJg7g!5e0!3m2!1sen!2s!4v1234567890"
            width="100%"
            height="100%"
            style="border:0;"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  `,
  styles: []
})
export class ContactComponent {
  bookingForm: FormGroup;
  isSubmitting = signal(false);
  successMessage = signal('');
  errorMessage = signal('');

  constructor(private fb: FormBuilder, private firebaseService: FirebaseService) {
    this.bookingForm = this.fb.group({
      name: ['', [Validators.required]],
      phone: ['', [Validators.required, Validators.pattern(/^[\d\s\-\+\(\)]+$/)]],
      service: ['', [Validators.required]],
      message: ['']
    });
  }

  async onSubmit() {
    if (this.bookingForm.invalid) return;

    this.isSubmitting.set(true);
    this.successMessage.set('');
    this.errorMessage.set('');

    try {
      const result = await this.firebaseService.submitBooking({
        name: this.bookingForm.get('name')?.value,
        phone: this.bookingForm.get('phone')?.value,
        service: this.bookingForm.get('service')?.value,
        message: this.bookingForm.get('message')?.value
      });

      this.successMessage.set(
        '✓ Booking submitted successfully! We\'ll contact you soon to confirm.'
      );
      this.bookingForm.reset();

      // Clear success message after 5 seconds
      setTimeout(() => this.successMessage.set(''), 5000);
    } catch (error: any) {
      this.errorMessage.set(
        'Error submitting booking. Please try again or contact us directly.'
      );
      console.error('Booking error:', error);
    } finally {
      this.isSubmitting.set(false);
    }
  }
}
