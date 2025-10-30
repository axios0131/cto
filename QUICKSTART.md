# Quick Start Guide

Get your SaaS landing page up and running in minutes!

## Prerequisites

- Node.js v14 or higher installed
- npm or yarn package manager

## Installation & Setup

### 1. Install Dependencies

```bash
npm install
```

This will install:
- React and React DOM
- Vite (build tool)
- Tailwind CSS and PostCSS
- ESLint for code quality

### 2. Start Development Server

```bash
npm run dev
```

Your site will be available at: **http://localhost:5173**

The dev server includes:
- Hot Module Replacement (HMR) - instant updates
- Fast refresh for React components
- Error overlay for debugging

### 3. Build for Production

```bash
npm run build
```

Creates an optimized production build in the `dist/` folder.

### 4. Preview Production Build

```bash
npm run preview
```

Preview your production build locally before deploying.

## Project Structure

```
├── src/
│   ├── components/         # All React components
│   │   ├── Navbar.jsx     # Top navigation
│   │   ├── Hero.jsx       # Hero section
│   │   ├── Features.jsx   # Features grid
│   │   ├── HowItWorks.jsx # Process steps
│   │   ├── Pricing.jsx    # Pricing plans
│   │   ├── Testimonials.jsx # Customer reviews
│   │   ├── FAQ.jsx        # FAQ accordion
│   │   └── Footer.jsx     # Site footer
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── public/                 # Static assets
├── index.html             # HTML template
├── tailwind.config.js     # Tailwind configuration
├── postcss.config.js      # PostCSS configuration
├── vite.config.js         # Vite configuration
└── package.json           # Project dependencies
```

## First Customizations

### 1. Update Branding

**File:** `src/components/Navbar.jsx` and `src/components/Footer.jsx`

```jsx
// Change "YourSaaS" to your company name
<span className="text-xl font-bold text-gray-900">YourCompany</span>
```

### 2. Update Hero Content

**File:** `src/components/Hero.jsx`

```jsx
// Update the main headline
<h1>
  Your Headline with{' '}
  <span className="text-primary-600">Highlighted Text</span>
</h1>

// Update the description
<p>Your compelling description here...</p>
```

### 3. Customize Colors

**File:** `tailwind.config.js`

```javascript
colors: {
  primary: {
    500: '#yourcolor',
    600: '#yourdarkercolor',
    // etc.
  },
}
```

### 4. Update Pricing

**File:** `src/components/Pricing.jsx`

Modify the `plans` array with your actual pricing and features.

### 5. Replace Placeholder Images

Update the URLs in `src/components/Testimonials.jsx`:
- Customer avatars
- Company logos

## Quick Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Check code quality |

## Deployment

### Deploy to Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow prompts

### Deploy to Netlify

1. Run: `npm run build`
2. Drag `dist/` folder to Netlify Drop
3. Done!

### Deploy to GitHub Pages

```bash
npm run build
# Push dist folder to gh-pages branch
```

## Common Issues

### Tailwind styles not working
- Ensure `@tailwindcss/postcss` is installed
- Check `postcss.config.js` is configured correctly
- Verify `index.css` has Tailwind directives

### Build fails
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear build cache: `rm -rf dist`
- Check Node.js version: `node --version`

### Dev server not starting
- Check if port 5173 is available
- Try: `npm run dev -- --port 3000`

## Next Steps

1. ✅ Review all sections and customize content
2. ✅ Replace placeholder images with real ones
3. ✅ Update colors to match your brand
4. ✅ Test on mobile devices
5. ✅ Set up analytics (Google Analytics, etc.)
6. ✅ Configure SEO meta tags
7. ✅ Deploy to production

## Need Help?

- Read the full [README.md](README.md)
- Check [FEATURES.md](FEATURES.md) for detailed implementation info
- Review Tailwind CSS docs: https://tailwindcss.com
- Review React docs: https://react.dev

## Tips for Success

1. **Test Responsive Design:** Use browser dev tools to test different screen sizes
2. **Performance:** Keep images optimized and under 200KB
3. **Accessibility:** Maintain proper heading hierarchy and ARIA labels
4. **SEO:** Update meta tags in `index.html`
5. **Analytics:** Add tracking scripts before `</body>` tag

---

**You're ready to go! 🚀**

Run `npm run dev` and start customizing your landing page.
