# NBH Store React Conversion

This project is a pixel-perfect conversion of the NBH Store website from HTML to React, maintaining identical visuals and behavior.

## Setup Instructions

### 1. Install Dependencies

```bash
cd nbh-store-react
npm install
```

### 2. Copy Assets from Original Site

You need to copy the following directories from the original `nbh.store` folder to the React `public` folder:

#### Required Directories:
```bash
# Copy from original site to public folder
cp -r ../nbh.store/core ./public/
cp -r ../nbh.store/lib ./public/
cp -r ../nbh.store/storage ./public/
cp -r ../nbh.store/revslider ./public/
```

Or on Windows PowerShell:
```powershell
Copy-Item -Path "..\nbh.store\core" -Destination ".\public\" -Recurse
Copy-Item -Path "..\nbh.store\lib" -Destination ".\public\" -Recurse
Copy-Item -Path "..\nbh.store\storage" -Destination ".\public\" -Recurse
Copy-Item -Path "..\nbh.store\revslider" -Destination ".\public\" -Recurse
```

### 3. Project Structure

```
nbh-store-react/
├── public/
│   ├── core/           # Theme and module files (from original)
│   ├── lib/            # JavaScript libraries (from original)
│   ├── storage/        # Images and media (from original)
│   ├── revslider/      # Slider assets (from original)
│   └── index.html      # Main HTML template with all CSS/JS links
├── src/
│   ├── components/
│   │   ├── Header.js   # Header component (exact HTML structure)
│   │   └── Footer.js   # Footer component
│   ├── pages/
│   │   └── Home.js     # Landing page component
│   ├── App.js          # Main app with routing
│   ├── App.css         # App styles
│   ├── index.js        # React entry point
│   └── index.css       # Global styles
├── package.json
└── README.md
```

### 4. Run the Development Server

```bash
npm start
```

The application will open at `http://localhost:3000`

### 5. Build for Production

```bash
npm run build
```

## Conversion Notes

### ✅ What's Been Maintained:

1. **Exact CSS Classes** - All original class names preserved
2. **HTML Structure** - Identical DOM structure
3. **IDs and Data Attributes** - All kept exactly as-is
4. **Inline Styles** - Converted to React style objects but values unchanged
5. **All Assets** - Images, fonts, CSS, JavaScript files used as-is

### 🔄 Conversions Made:

1. `class` → `className`
2. `for` → `htmlFor`
3. `onclick` → `onClick` (event handlers)
4. `style="color: red"` → `style={{color: 'red'}}`
5. Self-closing tags: `<img>` → `<img />`

### 📁 Pages Converted:

- ✅ Landing Page (index.html → Home.js)

### 🚀 To Convert Additional Pages:

1. Read the HTML file from the original site
2. Create a new component in `src/pages/`
3. Copy the HTML body content
4. Convert HTML attributes to JSX (class → className, etc.)
5. Add the route to App.js
6. Keep all CSS classes and IDs identical

### Example Page Conversion:

```javascript
// src/pages/About.js
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

function About() {
  return (
    <div className="page-template about-page">
      <Header />
      <main>
        {/* Paste converted HTML content here */}
      </main>
      <Footer />
    </div>
  );
}

export default About;
```

Then add to App.js:
```javascript
import About from './pages/About';
// ...
<Route path="/about" element={<About />} />
```

## Important Notes

- **DO NOT** modify CSS classes or IDs
- **DO NOT** change HTML structure
- **DO NOT** remove data attributes
- **KEEP** all inline styles
- **PRESERVE** all aria labels and accessibility attributes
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
