import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-whatsapp-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <a
      [href]="whatsappLink"
      target="_blank"
      rel="noopener noreferrer"
      class="fixed bottom-8 right-8 z-40 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-300 animate-bounce"
      [ngClass]="{ 'animate-none': scrolled() }"
      title="Chat on WhatsApp"
    >
      <svg class="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path
          d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.255.934l-.305.149-3.153-.828.842 3.035-.196.315a9.9 9.9 0 00-1.51 5.26c0 5.446 4.436 9.884 9.888 9.884 2.64 0 5.122-1.03 6.988-2.898 1.866-1.869 2.965-4.311 2.965-6.98 0-5.449-4.436-9.884-9.888-9.884zm8.589 18.498h-.002a11.979 11.979 0 01-8.351 3.355c-6.608 0-12-5.392-12-12 0-2.126.549-4.125 1.595-5.861L2.5 2l6.351 1.629a11.983 11.983 0 015.149-1.176c6.608 0 12 5.392 12 12 0 3.165-1.200 6.138-3.353 8.326z"
        />
      </svg>
    </a>
  `,
  styles: [
    `
      @keyframes bounce {
        0%, 100% {
          transform: translateY(0);
        }
        50% {
          transform: translateY(-0.5rem);
        }
      }
      :host ::ng-deep .animate-bounce {
        animation: bounce 1s infinite;
      }
    `
  ]
})
export class WhatsappButtonComponent {
  scrolled = signal(false);
  whatsappLink = 'https://wa.me/27123456789?text=Hi%20I\'d%20like%20to%20book%20at%20Kutana%20Salon';

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled.set(window.scrollY > 300);
  }
}
