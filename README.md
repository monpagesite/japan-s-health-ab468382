# Japan's Health - Medical Clinic Website

A modern, production-ready medical clinic website built with Vite, React 18, TypeScript, and Tailwind CSS.

## 🏥 About

Japan's Health is a patient-centered medical clinic offering convenient healthcare services with same-day and next-day appointments. The website features a warm minimalist design that balances clinical trust with approachability.

## 🚀 Features

- ⚡️ **Vite** - Lightning fast build tool
- ⚛️ **React 18** - Latest React with hooks
- 🔷 **TypeScript** - Full type safety
- 🎨 **Tailwind CSS** - Custom design system with warm minimalist aesthetic
- 🎯 **Lucide React** - Beautiful, consistent medical icons
- 📱 **Fully Responsive** - Mobile-first design with smooth animations
- ♿ **Accessible** - WCAG AA compliant with semantic HTML
- 🌐 **Japanese Language** - Optimized for Japanese typography with Noto Sans JP

## 🎨 Design System

### Color Palette
- **Primary**: #0A7C6F (Deep teal-green - medical trust)
- **Secondary**: #2C5F5D (Darker teal for depth)
- **Accent**: #FF6B4A (Warm coral for CTAs)
- **Background**: #FAFAF7 (Warm off-white)
- **Surface**: #F0EDE8 (Light beige for cards)
- **Text**: #1A1A1A (Near-black)

### Typography
- **Font**: Noto Sans JP (optimized for Japanese characters)
- **Headings**: Bold (700) and Semibold (600)
- **Body**: Regular (400)

## 📦 Installation

```bash
npm install
```

## 🛠️ Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 🏗️ Build

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## 🧹 Linting

Run ESLint:

```bash
npm run lint
```

## 📁 Project Structure

```
├── src/
│   ├── components/          # React components
│   │   ├── Header.tsx       # Sticky navigation with scroll behavior
│   │   ├── HeroSection.tsx  # Hero with asymmetric layout
│   │   ├── ServicesSection.tsx      # Medical services grid
│   │   ├── BookingFlowSection.tsx   # 3-step booking process
│   │   ├── AboutSection.tsx         # Clinic introduction
│   │   ├── AccessSection.tsx        # Location and hours
│   │   ├── BookingFormSection.tsx   # Appointment booking form
│   │   └── Footer.tsx       # Site footer
│   ├── lib/
│   │   └── siteContent.ts   # All site copy and data (centralized)
│   ├── App.tsx              # Main application component
│   ├── main.tsx             # Application entry point
│   └── index.css            # Global styles with custom properties
├── index.html               # HTML entry point with metadata
├── tailwind.config.js       # Custom color palette
└── vite.config.ts           # Vite configuration
```

## 🎯 Key Sections

1. **Header** - Sticky navigation with transparent-to-solid scroll transition
2. **Hero** - Trust-building headline with immediate booking CTA
3. **Services** - 5-card grid showcasing medical services
4. **Booking Flow** - Visual 3-step guide for appointments
5. **About** - Clinic philosophy and credentials
6. **Access** - Embedded map with hours and directions
7. **Booking Form** - Inline appointment request form with contact options
8. **Footer** - Contact details and quick links

## 🚀 Deployment

This site is optimized for deployment on Vercel:

1. Connect your repository to Vercel
2. Vercel will auto-detect Vite configuration
3. Build command: `npm run build`
4. Output directory: `dist`

## 📝 Content Management

All site content is centralized in `src/lib/siteContent.ts` for easy updates. To modify copy:

1. Open `src/lib/siteContent.ts`
2. Update the relevant section
3. Content is fully typed for safety

## 🎨 Customization

### Colors
Update colors in both files:
- `src/index.css` (CSS custom properties)
- `tailwind.config.js` (Tailwind theme)

### Typography
Font family is set in `src/index.css` using Google Fonts (Noto Sans JP)

## 📄 License

MIT License - feel free to use this template for your projects.

---

**Built with care for Japan's Health** 🏥
