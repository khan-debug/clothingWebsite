# LUXE ATELIER - Luxury Fashion Website

A complete frontend-only luxury fashion e-commerce website built with HTML, CSS, and vanilla JavaScript.

## 🌟 Features

### Pages
- **Home Page** (`index.html`) - Hero section, category grid, and featured content
- **Shop Page** (`shop.html`) - Product catalog with 8 products and filtering
- **About Page** (`about.html`) - Brand story and values
- **Contact Page** (`contact.html`) - Contact form and location info

### Interactive Features
✅ **Shopping Cart** - Add to cart with localStorage persistence
✅ **Product Filters** - Filter by All, New Drops, Essentials, Premium
✅ **Color Variants** - Click color dots to swap product images
✅ **Mobile Menu** - Responsive hamburger navigation
✅ **Form Validation** - Contact form with validation
✅ **Smooth Animations** - Hover effects and transitions

## 🎨 Design System

**Color Palette:**
- Primary: `#000000` (Black)
- Secondary: `#FFFFFF` (White)
- Accent: `#D4AF37` (Gold)

**Typography:**
- Headings: Georgia (Serif) - Premium feel
- Body: Arial/Helvetica (Sans-Serif) - Clean readability

**Spacing:** Generous padding and margins for luxury aesthetic

## 🚀 Quick Start

### Option 1: Use with Placeholder Images

1. Open `generate-placeholders.html` in your browser
2. Click "Download All Images" button
3. Move downloaded images to the `images/` folder
4. Open `index.html` in your browser

### Option 2: Use Your Own Images

1. Add your images to the `images/` folder following the naming in `images/README.md`
2. Open `index.html` in your browser

## 📁 Project Structure

```
Dev/
├── index.html              # Home page
├── shop.html               # Product catalog
├── about.html              # About us page
├── contact.html            # Contact page
├── styles.css              # Complete styling
├── script.js               # All JavaScript functionality
├── generate-placeholders.html  # Image generator tool
├── README.md               # This file
└── images/                 # Image assets folder
    └── README.md           # Image specifications
```

## 🛍️ Catalog Filter Demo

The shop page includes **4 filter categories**:

1. **All** - Shows all 8 products
2. **New Drops** - Shows 3 products (Shirt, Trousers, Wool Coat)
3. **Essentials** - Shows 3 products (Blazer, T-Shirt, Denim)
4. **Premium** - Shows 2 products (Cashmere Sweater, Leather Jacket)

### How Filters Work:

- Click any filter button to filter products
- Products fade in/out smoothly
- Active filter is highlighted
- "All" button resets to show everything

### Product Distribution:

| Category | Products |
|----------|----------|
| New Drops | Classic White Shirt, Slim Fit Trousers, Wool Coat |
| Essentials | Tailored Blazer, Cotton T-Shirt, Denim Jeans |
| Premium | Cashmere Sweater, Leather Jacket |

## 🎯 Interactive Features Explained

### 1. Shopping Cart
- Click "Add to Cart" on any product
- Cart counter updates in navigation
- Items stored in browser localStorage
- Notification appears on add

### 2. Color Swap
- Click colored dots under products
- Product image changes instantly
- Smooth fade transition
- Gold border shows active color

### 3. Product Filters
- Click filter buttons (All, New Drops, etc.)
- Products filter instantly
- Smooth fade-in animation
- Active button highlighted in black

### 4. Mobile Responsive
- Hamburger menu appears at 768px
- Full-screen mobile navigation
- Touch-friendly interface
- 1-column product grid on mobile

### 5. Contact Form
- Floating label animation
- Real-time validation
- Success/error messages
- Modern border-bottom styling

## 🔧 Customization

### Change Colors
Edit `styles.css` root variables (lines 17-22):
```css
:root {
    --color-black: #000000;
    --color-white: #FFFFFF;
    --color-gold: #D4AF37;
}
```

### Add More Products
1. Copy a product card in `shop.html`
2. Update the `data-category` attribute
3. Change product name, price, and images
4. Product automatically works with filters!

### Modify Filter Categories
1. Edit filter buttons in `shop.html` (lines 46-49)
2. Update product `data-category` attributes
3. Filters work automatically via JavaScript

## 📱 Responsive Breakpoints

- **Desktop:** > 768px (4-column grid)
- **Tablet:** 768px (2-column grid)
- **Mobile:** < 480px (1-column grid)

## 🌐 Browser Support

Works on all modern browsers:
- Chrome/Edge (Chromium)
- Firefox
- Safari
- Opera

## 📦 No Dependencies

This project uses **zero external libraries**:
- No jQuery
- No Bootstrap
- No React/Vue
- Pure vanilla JavaScript
- Clean, maintainable code

## 🎓 What's Included

### HTML Features
- Semantic HTML5 structure
- SEO-friendly markup
- Accessible navigation
- Form validation attributes

### CSS Features
- CSS Grid layouts
- Flexbox for alignment
- Custom animations
- Media queries
- Modern selectors

### JavaScript Features
- ES6+ syntax
- LocalStorage API
- DOM manipulation
- Event delegation
- Intersection Observer

## 📸 Screenshot Guide

When adding real images, follow these guidelines:

**Product Photos:**
- Clean, minimal backgrounds
- Consistent lighting
- 4:5 aspect ratio (800x1000px)
- JPEG format, optimized for web

**Hero Images:**
- High resolution (1920x1080px)
- Professional photography
- Clear focal point
- Not too busy

## 🚫 What's NOT Included

This is a **frontend demo** only:
- No backend/server
- No real payment processing
- No user authentication
- No database
- No order management

## 💡 Usage Tips

1. **Testing Cart:** Open browser DevTools > Application > LocalStorage to see cart data
2. **Clear Cart:** Uncomment lines 283-284 in `script.js` and refresh page
3. **Mobile Testing:** Use browser DevTools responsive mode
4. **Filter Testing:** Try all filter combinations on shop page

## 🔗 File References

- Hero styling: [styles.css:159-177](styles.css#L159-L177)
- Filter logic: [script.js:151-179](script.js#L151-L179)
- Cart function: [script.js:22-48](script.js#L22-L48)
- Product grid: [shop.html:57-168](shop.html#L57-L168)

## 📝 License

Free to use for personal and commercial projects.

## 🙋 Support

For issues or questions about the demo:
1. Check `images/README.md` for image specifications
2. Verify all files are in correct locations
3. Open browser console to check for errors
4. Ensure images folder exists with all required files

---

**Built with ❤️ for luxury fashion demonstrations**

*LUXE ATELIER - Timeless fashion for the modern era*
