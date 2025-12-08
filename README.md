# SALO - Never Miss a Discount Again

SALO is a modern web application that helps users find and access exclusive discounts across Pakistan. Browse deals from clothing brands, restaurants, pharmacies, and supermarkets all in one place.

### 🌐 Live Overview

[![View Live](https://img.shields.io/badge/View%20Live-%231DA1F2?style=for-the-badge&logo=github&logoColor=white)](https://saadmdev.github.io/Salo/#/)

## Features

- 🏷️ **Exclusive Discounts** - Access special offers from trusted brands
- 🛍️ **Multiple Categories** - Clothing, Restaurants, Pharmacies, Supermarkets
- 📱 **Fully Responsive** - Works seamlessly on all devices
- 🎨 **Modern UI** - Beautiful orange and white theme
- 👤 **User Profiles** - Save your details and track your savings
- 📊 **Statistics** - Track QR scans, orders, and loyalty points
- 🔍 **Easy Navigation** - Find deals quickly with intuitive interface

## Tech Stack

- **React 19** - Modern React with latest features
- **Vite** - Fast build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS 4** - Utility-first CSS framework
- **React Icons** - Beautiful icon library

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/salo.git
cd salo
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
salo/
├── src/
│   ├── components/     # Reusable components (Navbar, Footer, etc.)
│   ├── pages/          # Page components (Home, Login, Profile, etc.)
│   ├── data/           # Data files (segments, brands, offers)
│   ├── App.jsx         # Main app component
│   └── main.jsx        # Entry point
├── public/             # Static assets
└── package.json        # Dependencies and scripts
```

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Vercel will automatically detect Vite and deploy

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Import your GitHub repository
4. Build command: `npm run build`
5. Publish directory: `dist`

### Deploy to GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts:
```json
"deploy": "npm run build && gh-pages -d dist"
```
3. Run: `npm run deploy`

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.

## Contact

For questions or support, please contact support@salo.pk

---

Made with ❤️ for Pakistan
