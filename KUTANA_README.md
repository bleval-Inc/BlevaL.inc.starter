# 🏢 Kutana Salon - Premium Hair Styling Website

A sophisticated, production-ready salon website built with **Angular 21** and **Tailwind CSS**. Featuring a premium, Afro-chic aesthetic with mobile-first responsive design.

## 🎨 Design System

- **Deep Espresso** `#1a0a0a` - Primary background
- **Warm Gold** `#c9a96e` - Accent, buttons, highlights
- **Cream** `#f5f0e8` - Sections, contrast background
- **White** `#ffffff` - Text and spacing

### Typography
- **Headings:** Playfair Display (serif)
- **Body:** Inter (sans-serif)

---

## 📋 Features

✅ **5 Premium Pages**
- Home (hero, services snapshot, gallery preview, CTAs)
- Services (categorized by haircuts, color, treatments)
- Gallery (masonry grid with filtering)
- About (story, team, location, hours)
- Contact (booking form, map, contact info)

✅ **Advanced Functionality**
- Firebase Firestore integration for booking submissions
- Responsive email notifications
- Google Maps embed
- WhatsApp floating button with pre-filled message
- Smooth animations and transitions
- Mobile-first responsive design
- Clean, maintainable component architecture

✅ **Premium UX**
- Sticky navigation bar
- Smooth page transitions
- Luxury spacing and typography
- Subtle hover animations
- Professional form validation
- Loading states and success/error messages

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Angular CLI 21+

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up Firebase configuration:**
   - Copy `src/environments/environment.example.ts` to `src/environments/environment.ts`
   - Update with your Firebase project credentials
   - Get credentials from [Firebase Console](https://console.firebase.google.com)

3. **Update contact information:**
   - Edit WhatsApp number in `src/app/components/whatsapp-button.component.ts` (line ~13)
   - Update salon details in footer and about pages
   - Update Google Maps embed in contact and about pages

4. **Development server:**
   ```bash
   npm start
   ```
   Navigate to `http://localhost:4200/`

---

## 📦 Project Structure

```
src/app/
├── pages/
│   ├── home.component.ts          # Hero, services, gallery preview
│   ├── services.component.ts      # Service listings by category
│   ├── gallery.component.ts       # Masonry gallery with filters
│   ├── about.component.ts         # Story, team, location
│   └── contact.component.ts       # Booking form, map
├── components/
│   ├── navbar.component.ts        # Sticky navigation
│   ├── footer.component.ts        # Footer with links
│   └── whatsapp-button.component.ts # Floating WhatsApp button
├── services/
│   └── firebase.service.ts        # Firestore integration
├── app.ts                         # Root component
├── app.routes.ts                  # Route configuration
└── app.scss                       # Global styles
```

---

## 🔧 Configuration

### Firebase Setup

1. Create a Firebase project at [firebase.google.com](https://firebase.google.com)
2. Enable Firestore Database
3. Create a collection named `bookings`
4. Set up security rules:
   ```json
   {
     "rules": {
       "bookings": {
         ".write": true,
         ".read": false
       }
     }
   }
   ```
5. Copy your credentials to `environment.ts`

### Customize Content

- **Services:** Update `src/app/pages/services.component.ts` arrays
- **Team:** Update team members in `src/app/pages/about.component.ts`
- **Hours:** Update in footer and about pages
- **Contact:** Update phone, email, address, WhatsApp link

---

## 🎨 Styling

Uses **Tailwind CSS 4** with custom theme:

```tsx
// Color classes
bg-[#1a0a0a]    // Deep Espresso
bg-[#c9a96e]    // Warm Gold
bg-[#f5f0e8]    // Cream
text-[#1a0a0a]  // Dark text
```

### Global Styles
- `src/styles.scss` - Tailwind & Material configuration
- `src/app/app.scss` - Custom animations & utilities

---

## 📱 Responsive Design

- **Mobile:** Full-width, touch-friendly
- **Tablet:** Optimized layouts
- **Desktop:** Premium wide layouts

All pages tested on:
- iPhone (375px)
- Tablet (768px)
- Desktop (1920px+)

---

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

Output: `dist/kutana-salon/browser/`

### Deploy to Netlify/Vercel

**Netlify:**
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist/kutana-salon/browser
```

**Vercel:**
```bash
npm install -g vercel
vercel --prod
```

---

## 🔒 Environment Variables

Create `.env` file (DO NOT commit):
```
FIREBASE_API_KEY=your_key_here
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_AUTH_DOMAIN=your_auth_domain
```

---

## 📞 Contact Integration

### WhatsApp Button
- Located: Bottom-right corner (always visible)
- Click to: Opens WhatsApp with pre-filled message
- Update number: `src/app/components/whatsapp-button.component.ts`

### Contact Form
- Validates: Name, Phone, Service selection
- Submits to: Firestore `bookings` collection
- Firebase handles notifications (optional)

---

## 🎯 Best Practices

- ✅ Standalone components (Angular 14+)
- ✅ Signal-based state management
- ✅ Reactive forms with validation
- ✅ SEO-friendly routing
- ✅ Accessibility (WCAG 2.1 AA)
- ✅ Performance optimized
- ✅ Clean code architecture

---

## 📸 Image Optimization

Placeholder images used. Replace with real salon photos:

1. **Hero:** `src/app/pages/home.component.ts`
2. **Gallery:** `src/app/pages/gallery.component.ts`
3. **Team avatars:** `src/app/pages/about.component.ts`

Recommended sizes:
- Hero: 1920x1080px
- Gallery: 400x400px minimum
- Team: 300x300px

---

## 🐛 Troubleshooting

### Firebase Connection Issues
```typescript
// Check browser console for errors
// Verify Firebase credentials in environment.ts
// Check Firestore security rules allow writes
```

### Tailwind Styles Not Applied
```bash
# Rebuild Tailwind
npm run build

# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

### WhatsApp Link Not Working
- Ensure phone number format: `+countrycode phonenumber`
- Test directly: `https://wa.me/27123456789`

---

## 📚 Resources

- [Angular Documentation](https://angular.io/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Firebase Web SDK](https://firebase.google.com/docs/web)
- [MDN Web Docs](https://developer.mozilla.org/en-US/)

---

## 📄 License

This project is provided as-is for Bleval.Inc Starter Package use.

---

## 🤝 Support

For issues or questions:
1. Check environment setup
2. Review console errors
3. Verify Firebase configuration
4. Contact support team

---

## ✨ Features Coming Soon

- [ ] Online booking calendar integration
- [ ] Email notifications
- [ ] Customer reviews section
- [ ] Image lazy loading
- [ ] Dark mode toggle
- [ ] Multi-language support
- [ ] Instagram feed integration
- [ ] Testimonials carousel

---

**Created with ❤️ for Kutana Salon**

*Where style meets precision.*

---

## Quick Checklist Before Launch

- [ ] Update Firebase credentials in `environment.ts`
- [ ] Replace placeholder images with real photos
- [ ] Update salon contact information
- [ ] Update WhatsApp phone number
- [ ] Update Google Maps embed coordinates
- [ ] Update team member information
- [ ] Configure Firestore security rules
- [ ] Set up email notifications (optional)
- [ ] Test on mobile devices
- [ ] Test form submissions
- [ ] Configure domain name
- [ ] Set up SSL certificate
- [ ] Deploy to production
