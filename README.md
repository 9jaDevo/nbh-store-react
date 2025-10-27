# NBH Store - React E-commerce Application

A modern, pixel-perfect React conversion of the NBH Store e-commerce website, featuring a complete product catalog with interactive product details pages.

## 🌟 Features

- **Homepage** with video slider and category banners
- **Product Listings** with 6 featured products
- **Product Details Page** with:
  - Product image with zoom functionality
  - Dynamic quantity selector
  - Add to Cart & Buy Now buttons
  - WhatsApp direct contact
  - Tab navigation (Description, Reviews)
  - Star ratings and review system
  - Social media share buttons
  - Related products section
- **Responsive Design** for all screen sizes
- **React Router** for seamless navigation
- **Complete CSS Styling** matching original WoodMart theme

## 🚀 Quick Start

### Prerequisites

- Node.js v22.21.0 or higher
- npm 10.9.4 or higher

### Installation

```bash
# Clone the repository
git clone https://github.com/9jaDevo/nbh-store-react.git

# Navigate to project directory
cd nbh-store-react

# Install dependencies
npm install

# Start development server
npm start
```

The application will open at [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
nbh-store-react/
├── public/
│   ├── core/                    # WoodMart theme files
│   │   ├── modules/            # Core modules (Elementor, Revolution Slider)
│   │   └── views/              # CSS stylesheets and JS scripts
│   ├── lib/                    # JavaScript libraries (jQuery, etc.)
│   ├── storage/                # Product images and media assets
│   ├── revslider/              # Revolution slider assets
│   └── index.html              # Main HTML with CSS imports
├── src/
│   ├── components/
│   │   ├── Header.js           # Site header with navigation
│   │   ├── Footer.js           # Site footer
│   │   └── Footer.css          # Footer styles
│   ├── pages/
│   │   ├── Home.js             # Homepage component
│   │   ├── Home.css            # Homepage styles
│   │   ├── ProductDetails.js   # Product details page
│   │   └── ProductDetails.css  # Product details styles
│   ├── App.js                  # Main app with routing
│   ├── App.css                 # Global app styles
│   └── index.js                # React entry point
```

## 🛠️ Tech Stack

- **React** 18.2.0 - UI library
- **React Router DOM** 6.20.0 - Client-side routing
- **CSS3** - Styling (WoodMart theme)
- **JavaScript (ES6+)** - Core functionality

## 🎯 Key Components

### Header
- Logo and branding
- Navigation menu
- Search functionality
- Shopping cart icon
- Mobile responsive menu

### Product Card
- Product image
- Product title and price
- Clickable links to product details
- Hover effects

### Product Details Page
- **Breadcrumb Navigation** - Previous/Next/Back to shop
- **Product Gallery** - Main image with zoom
- **Product Info** - Title, price (₦80,000.00), category
- **Quantity Controls** - +/- buttons
- **Action Buttons** - Add to Cart, Buy Now
- **WhatsApp Integration** - Direct contact button
- **Tabs** - Description and Reviews
- **Social Sharing** - Facebook, Twitter, Pinterest, LinkedIn, WhatsApp, Telegram
- **Rating System** - 5-star display with breakdown
- **Review Form** - Submit customer reviews
- **Related Products** - Suggested items

## � Routes

| Route          | Component      | Description             |
| -------------- | -------------- | ----------------------- |
| `/`            | Home           | Homepage with products  |
| `/product/:id` | ProductDetails | Individual product page |

### Available Product Routes:
- `/product/white-countertop-basin`
- `/product/flush-door-steel`
- `/product/golden-bend-basin`
- `/product/tubular-latch`
- `/product/porcelain-floor`
- `/product/customised-bathroom`

## 🎨 CSS Architecture

CSS files are loaded externally via `<link>` tags in `public/index.html` to avoid webpack image resolution issues. Key CSS files include:

- **Main Theme**: `maind0cc.css`
- **Revolution Slider**: `sr7d0cc.css`
- **Banners**: `el-banner.mind0cc.css`
- **Elementor**: `post-7d0cc.css`, `post-29036d0cc.css`
- **Design**: `designd0cc.css`
- **Custom Frontend**: `custom-frontend.mind0cc.css`

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: 576px - 767px
- **Small Mobile**: Below 576px

## 🚀 Build & Deploy

### Development
```bash
npm start
```

### Production Build
```bash
npm run build
```

### Deploy to GitHub Pages
```bash
npm run deploy
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**9jaDevo**
- GitHub: [@9jaDevo](https://github.com/9jaDevo)

## 🙏 Acknowledgments

- Original design based on WoodMart theme
- Product images and assets from NBH Store
- Icons from Font Awesome and custom SVG

## 📧 Contact

For inquiries about NBH Store products, visit [nbh.store](https://nbh.store)

---

**Note**: This is a React conversion of the NBH Store e-commerce website, created for demonstration and educational purposes.
- **MAINTAIN** exact pixel dimensions

## Dependencies

- react: ^18.2.0
- react-dom: ^18.2.0
- react-router-dom: ^6.20.0
- react-scripts: 5.0.1

## Browser Support

Same as original site:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2025 NBH Store. All rights reserved.
