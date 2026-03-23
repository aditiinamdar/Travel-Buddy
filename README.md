# Travelly - Modern Travel Booking Application

A sleek, modern travel website built with **Next.js 16**, **React 19**, and **TypeScript**, featuring a stunning dark-themed UI with smooth animations and interactive components. Designed with 2026 aesthetic principles including contemporary typography, gradient accents, and professional micro-interactions.

## ✨ Key Features

### Core Features
- **Responsive Design** - Optimized for desktop, tablet, and mobile devices
- **Dark Theme** - Professional dark UI (#0f0f0f background) with green accent gradients
- **Component-Driven Architecture** - Modular, reusable React components
- **Smooth Animations** - Powered by Framer Motion for engaging user experience
- **Search & Filter** - Real-time destination filtering in PopularDestinations section

### Interactive Components
- **Hero Section** - Eye-catching landing banner with CTA button and animations
- **Navigation Bar** - Sticky header with mobile menu and smooth transitions
- **Stats Section** - Animated counter cards displaying impressive metrics (100K+ travelers, 50+ destinations, etc.)
- **Testimonials Carousel** - Auto-playing reviews carousel with manual navigation and star ratings
- **Scroll Progress Bar** - Visual indicator of page scroll position
- **Back-to-Top Button** - Smart floating button appearing after scroll threshold
- **Popular Destinations** - Searchable destination grid with hover effects
- **Packages Section** - Travel package cards with pricing information
- **Footer** - Contact section and about information

## 🎨 Design & Typography

- **Dark Aesthetic**: #0f0f0f background with sophisticated black/60 overlays and backdrop blur effects
- **Modern Fonts**: Inter (primary) + Space Mono (code), imported from Google Fonts
- **Typography Hierarchy**:
  - Headings: Font-weight 700-800, letter-spacing -0.03em
  - Labels: Font-weight 600, letter-spacing -0.02em
  - Body: Font-weight 400, letter-spacing -0.01em
- **Color Palette**:
  - Primary: Green gradients (from-green-400 to-green-600)
  - Text: #e5e7eb (light gray)
  - Background: #0f0f0f with semi-transparent overlays

## 🚀 Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| Next.js | 16.1.0 | React framework with App Router |
| React | 19.2.3 | UI library |
| TypeScript | 5.x | Type safety |
| Tailwind CSS | 4.1.8 | Utility-first styling |
| Framer Motion | Latest | Animation library |
| PostCSS | Latest | CSS preprocessing |

## 📦 Project Structure

```
travelly-main/
├── app/
│   ├── layout.tsx          # Root layout with font setup
│   ├── page.tsx            # Main page with all components
│   └── globals.css         # Global styles and component CSS
├── components/
│   ├── Hero.tsx            # Hero banner section
│   ├── Navbar.tsx          # Navigation header
│   ├── Stats.tsx           # Animated stats counter
│   ├── Testimonials.tsx    # Carousel with reviews
│   ├── ScrollProgress.tsx  # Scroll progress bar
│   ├── BackToTop.tsx       # Floating back-to-top button
│   ├── PopularDestinations.tsx  # Searchable destinations (ENHANCED)
│   ├── Packages.tsx        # Travel packages
│   ├── Footer.tsx          # Footer section
│   └── Button.tsx          # Reusable button component
├── constants/
│   └── index.ts            # Application constants
├── public/                 # Static assets
├── package.json            # Dependencies
├── tsconfig.json           # TypeScript configuration
├── tailwind.config.ts      # Tailwind CSS configuration
├── next.config.ts          # Next.js configuration
└── README.md               # This file
```

## 🎬 Animation Features

All interactive components use **Framer Motion** for smooth, performant animations:

- **Entrance Animations**: Staggered animations with configurable delays
- **Hover Effects**: Scale, shadow, and color transitions on interactive elements
- **Scroll Animations**: Progress bar updates dynamically with scroll position
- **Carousel Transitions**: Smooth slide transitions with AnimatePresence
- **Counter Animations**: Smooth number animations in stats section
- **Visibility Toggles**: Smart appearance/disappearance with scroll threshold

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ or later
- npm or yarn package manager

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd travelly-main
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser

4. **Build for production**
   ```bash
   npm run build
   npm run start
   ```

### Available Scripts
- `npm run dev` - Start development server with hot reload
- `npm run build` - Create optimized production build
- `npm run start` - Start production server
- `npm run lint` - Run ESLint for code quality checks

## 🔍 Component Highlights

### Stats Component
- Displays 4 animated metric cards
- Counters animate from 0 to target value on page load
- Green gradient styling with responsive grid (1/2/4 columns)
- Hover effects with scale transform

### Testimonials Carousel
- 4 customer testimonial cards with star ratings
- Auto-play at 5-second intervals (pause on interaction)
- Manual navigation with previous/next buttons
- Smooth slide transitions with Framer Motion

### Search & Filter (PopularDestinations)
- Real-time search input for filtering destinations
- Dynamically filtered location cards
- Clear button for resetting search
- "No results" message when no matches found

### Scroll Features
- **ScrollProgress**: Fixed progress bar showing page scroll percentage
- **BackToTop**: Floating button that appears after 300px scroll, smooth scroll to top with glow effect

## 🎯 Design Philosophy

Built with 2026 aesthetic principles:
- **Minimalist Dark Theme**: Reduces eye strain, modern professional appearance
- **Micro-interactions**: Subtle animations enhance engagement without distraction
- **Responsive Typography**: Letter-spacing and font-weights optimize readability
- **Gradient Accents**: Green gradients create visual interest against dark background
- **Accessibility-Conscious**: High contrast ratios (#e5e7eb on #0f0f0f), large interactive targets

## 📱 Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Android)

## 🤝 Contributing

Contributions welcome! Please follow the existing component patterns and ensure TypeScript compliance.

## 📄 License

This project is open source and available under the MIT License.

