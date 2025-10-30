# SaaS Landing Page

A modern, fully responsive SaaS landing page built with React and Tailwind CSS.

## Features

- ✨ Modern and clean UI/UX design
- 📱 Fully responsive (mobile, tablet, desktop)
- ⚡ Fast performance with Vite
- 🎨 Styled with Tailwind CSS
- 🧩 Component-based architecture
- 🎭 Smooth animations and transitions
- ♿ Accessible design

## Page Sections

1. **Hero Section** - Eye-catching hero with CTA buttons and animated background
2. **Features Section** - 8 feature cards with icons showcasing key capabilities
3. **How It Works** - 4-step process with visual elements
4. **Pricing Section** - 3 pricing tiers with feature comparison
5. **Testimonials** - Customer testimonials with company logos
6. **FAQ Section** - Expandable accordion-style FAQ
7. **Footer** - Comprehensive footer with links and social media

## Tech Stack

- **React** - Frontend framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **JavaScript (ES6+)** - Programming language

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd <project-directory>
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist` folder.

## Preview Production Build

```bash
npm run preview
```

## Customization Guide

### Content Updates

All content is easily customizable. Here are the main areas:

#### Hero Section (`src/components/Hero.jsx`)
- Update headline and subheadline
- Modify CTA button text and actions
- Customize hero image/illustration

#### Features (`src/components/Features.jsx`)
- Edit feature titles and descriptions
- Change icons (using Heroicons SVG paths)
- Add or remove features

#### How It Works (`src/components/HowItWorks.jsx`)
- Modify step descriptions
- Update icons for each step
- Change the number of steps

#### Pricing (`src/components/Pricing.jsx`)
- Update pricing tiers and costs
- Modify feature lists
- Change plan descriptions

#### Testimonials (`src/components/Testimonials.jsx`)
- Replace testimonial content
- Update customer information
- Change company logos (replace placeholder URLs)

#### FAQ (`src/components/FAQ.jsx`)
- Add or remove questions
- Update answers
- Customize styling

#### Footer (`src/components/Footer.jsx`)
- Update navigation links
- Modify social media links
- Change company information

### Styling Customization

#### Colors (`tailwind.config.js`)
Modify the primary color palette:
```javascript
colors: {
  primary: {
    // Update these values
    500: '#3b82f6',
    600: '#2563eb',
    // etc.
  },
}
```

#### Fonts
Add custom fonts in `index.html` and update `tailwind.config.js`:
```javascript
theme: {
  extend: {
    fontFamily: {
      sans: ['Your Font', 'sans-serif'],
    },
  },
}
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx      # Navigation header
│   ├── Hero.jsx        # Hero section
│   ├── Features.jsx    # Features grid
│   ├── HowItWorks.jsx  # How it works section
│   ├── Pricing.jsx     # Pricing plans
│   ├── Testimonials.jsx # Customer testimonials
│   ├── FAQ.jsx         # FAQ accordion
│   └── Footer.jsx      # Footer section
├── App.jsx             # Main app component
├── main.jsx           # Entry point
└── index.css          # Global styles
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the [MIT License](LICENSE).

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
