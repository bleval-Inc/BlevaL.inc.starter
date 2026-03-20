# 🖼️ Kutana Salon - Image Setup Guide

## 📁 Folder Structure Created
```
src/assets/images/
├── home/
│   ├── hero-banner.jpg          → Home page hero background
│   └── featured-service.jpg     → Featured service showcase
├── about/
│   ├── salon-interior.jpg       → "Our Story" section image
│   └── team.jpg                 → Team member profile images
├── services/
│   ├── haircut.jpg              → Haircuts service card
│   ├── coloring.jpg             → Color service card
│   ├── treatment.jpg            → Treatments service card
│   └── braids.jpg               → (Optional) Braids showcase
└── gallery/
    ├── cuts/
    │   ├── cut-1.jpg            → Precision Fade
    │   ├── cut-2.jpg            → Twisted Perfection
    │   ├── cut-3.jpg            → Textured Waves
    │   ├── cut-4.jpg            → Locs & Personality
    │   └── cut-5.jpg            → (Optional) Additional cut
    ├── color/
    │   ├── color-1.jpg          → Bold Cherry Red
    │   ├── color-2.jpg          → Golden Highlights
    │   ├── color-3.jpg          → Sunset Balayage
    │   └── color-4.jpg          → Rich Burgundy
    ├── braids/
    │   ├── braids-1.jpg         → Signature Braids
    │   └── braids-2.jpg         → Crown Braids
    └── salon/
        ├── salon-1.jpg          → Salon Entrance
        └── salon-2.jpg          → Styling Station
```

## 🔗 Recommended Free Stock Photo Sources

### Primary Source: **Unsplash** (https://unsplash.com)
- **Best for:** High-quality, professional salon images
- **License:** Free for commercial use (no attribution required)
- **Quality:** 4K resolution available

### Secondary Sources:
- **Pexels** (https://pexels.com) - Similar to Unsplash
- **Pixabay** (https://pixabay.com) - Diverse library
- **Freepik** (https://freepik.com) - Mix of free/premium

---

## 🖼️ Image Download Guide by Category

### **HOME SECTION** (`src/assets/images/home/`)
**1. hero-banner.jpg**
- Unsplash: Search "luxury salon interior" or "modern hair salon"
- Size: 1920x1080px or larger
- Purpose: Hero section background/accent

**2. featured-service.jpg**
- Unsplash: Search "professional hairstyling" or "hair styling process"
- Size: 800x600px or larger
- Purpose: Featured service display (optional)

---

### **ABOUT SECTION** (`src/assets/images/about/`)
**1. salon-interior.jpg**
- Unsplash: Search "elegant salon interior" or "modern beauty salon"
- Size: 800x600px or larger
- Purpose: "Our Story" section image
- Alternative search: "salon workspace" or "hair salon ambiance"

**2. team.jpg**
- Unsplash: Search "professional women team" or "diverse professionals"
- Size: 600x600px or larger
- Purpose: Team member profile images (used for all team members)
- Alternative: "women in salon" or "beauty professionals"

---

### **SERVICES SECTION** (`src/assets/images/services/`)
**1. haircut.jpg**
- Unsplash: Search "professional haircut" or "fade haircut"
- Size: 700x600px or larger
- Purpose: Haircuts service card image

**2. coloring.jpg**
- Unsplash: Search "hair coloring salon" or "professional dye application"
- Size: 700x600px or larger
- Purpose: Color service card image

**3. treatment.jpg**
- Unsplash: Search "hair treatment salon" or "spa hair care"
- Size: 700x600px or larger
- Purpose: Treatments service card image

**4. braids.jpg** (Optional)
- Unsplash: Search "protective braids" or "salon braiding"
- Size: 700x600px or larger
- Purpose: Braids showcase (if needed)

---

### **GALLERY SECTION** (`src/assets/images/gallery/`)

#### **CUTS** (`cuts/`)
- **cut-1.jpg** - "Precision Fade": Search "fade haircut professional"
- **cut-2.jpg** - "Twisted Perfection": Search "twisted hairstyle"
- **cut-3.jpg** - "Textured Waves": Search "textured waves hairstyle"
- **cut-4.jpg** - "Locs & Personality": Search "locs hairstyle"
- **cut-5.jpg** - Additional: Search "natural hair cut"

**Recommended Size:** 600x700px (portrait orientation)

#### **COLOR** (`color/`)
- **color-1.jpg** - "Bold Cherry Red": Search "red hair color vibrant"
- **color-2.jpg** - "Golden Highlights": Search "golden highlights hair"
- **color-3.jpg** - "Sunset Balayage": Search "balayage hair color"
- **color-4.jpg** - "Rich Burgundy": Search "burgundy hair color"

**Recommended Size:** 600x700px (portrait orientation)

#### **BRAIDS** (`braids/`)
- **braids-1.jpg** - "Signature Braids": Search "beautiful braids hairstyle"
- **braids-2.jpg** - "Crown Braids": Search "crown braid protective style"

**Recommended Size:** 600x700px (portrait orientation)

#### **SALON** (`salon/`)
- **salon-1.jpg** - "Salon Entrance": Search "salon entrance modern"
- **salon-2.jpg** - "Styling Station": Search "salon styling station workspace"

**Recommended Size:** 600x700px (portrait orientation)

---

## 📥 Quick Download Steps

1. Go to [Unsplash.com](https://unsplash.com)
2. Search for the recommended keyword (e.g., "professional haircut")
3. Click on the image you like
4. Click "Download" button (free option)
5. Rename the downloaded image to match the filename above
6. Save it in the corresponding folder in `src/assets/images/`

---

## ✅ Image Specifications

### **Recommended Dimensions:**
- **Hero/Feature Images:** 1920x1080px (16:9 ratio)
- **Service Cards:** 700x600px (landscape)
- **Gallery Items:** 600x700px (portrait)
- **Profile Images:** 600x600px (square)

### **File Format:**
- JPG or PNG preferred
- WebP for better compression (optional)
- Keep file sizes under 500KB for optimal web performance

### **Image Tips:**
- Use images with good contrast against text
- Ensure faces/subjects are clearly visible
- Prefer natural lighting over studio lighting
- Use consistent color tones across gallery
- Test responsiveness on mobile devices

---

## 🔄 Component Usage

The components have been updated to reference these image paths:

### Home Component
```
- Service cards now display haircut.jpg, coloring.jpg, treatment.jpg
```

### About Component
```
- "Our Story" section displays salon-interior.jpg
- Team member cards display team.jpg
```

### Gallery Component
```
- Gallery items display dynamic images based on category
- Path format: assets/images/gallery/{category}/{filename}.jpg
```

---

## ⚠️ Important Notes

1. **Fallback Images:** If an image fails to load, add a fallback in your component:
   ```html
   (error)="image.src='assets/images/placeholder.jpg'"
   ```

2. **Lazy Loading:** Consider implementing lazy loading for gallery images:
   ```html
   loading="lazy"
   ```

3. **Responsive Images:** Images use `object-cover` for proper scaling

4. **WebP Optimization:** For production, consider converting JPGs to WebP for better compression

5. **Testing:** Run the app and test all pages to ensure images load properly

---

## 🎯 Next Steps

1. ✅ Download images from Unsplash using the recommended searches above
2. ✅ Save them in the correct folders with the specified filenames
3. ✅ Run the application to preview: `ng serve`
4. ✅ Visit each page to verify images display correctly
5. ✅ Optimize images if needed using tools like TinyPNG or ImageOptim

---

## 📧 Support

If images don't load:
- Check file paths (case-sensitive on Linux/Mac)
- Verify file names match exactly
- Check browser console for 404 errors
- Ensure Angular is serving the `src/assets/` folder correctly

Enjoy building your beautiful salon website! 🎨✨
